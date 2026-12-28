<?php
declare(strict_types=1);
/*
 * Besucherzählung auf dem Server (Entscheidung von Niklas, 28. Dezember 2026: Matomo ohne Skript und ohne Cookie beim Besucher).
 * Wird von seite.php (Seitenaufrufe) und kontakt.php (abgeschickte Formulare) eingebunden, ist selbst keine aufrufbare Seite.
 *
 * Es wird nur verwendet, was der Browser beim Abruf ohnehin mitschickt. Die IP-Adresse geht nie an Matomo und wird nicht gespeichert:
 * Sie wird gekürzt und nur zusammen mit einem Tagesschlüssel in eine Kennung umgerechnet. Der Schlüssel wird täglich durch einen
 * neuen ersetzt, danach lässt sich keine Kennung mehr nachrechnen und niemand über den Tag hinaus wiedererkennen.
 * Nicht gezählt wird, wer widersprochen hat (Cookie np-statistik=aus) oder wessen Browser „Do Not Track“ oder „Global Privacy Control“ sendet.
 *
 * Zugangsdaten sind nicht nötig. Fehler werden ohne Angaben zum Besucher protokolliert und stören die Seite nie.
 */

const NP_STATISTIK_COOKIE = 'np-statistik';

/** Ziel der Zählung. Die Umgebungsvariablen gibt es nur für lokale Tests. */
function np_statistik_ziel(): array
{
    return [
        'matomo' => getenv('NP_STATISTIK_MATOMO') ?: 'https://statistik.np-webdesign.de/matomo.php',
        'host' => getenv('NP_STATISTIK_HOST') ?: 'np-webdesign.de',
        'site' => 1,
    ];
}

/** Darf dieser Aufruf gezählt werden? Testversionen auf anderen Hosts zählen nie mit. */
function np_statistik_erlaubt(): bool
{
    return strtolower($_SERVER['HTTP_HOST'] ?? '') === np_statistik_ziel()['host']
        && ($_COOKIE[NP_STATISTIK_COOKIE] ?? '') !== 'aus'
        && ($_SERVER['HTTP_DNT'] ?? '') !== '1'
        && ($_SERVER['HTTP_SEC_GPC'] ?? '') !== '1'
        && ($_SERVER['HTTP_USER_AGENT'] ?? '') !== '';
}

/** IP-Adresse kürzen: IPv4 auf die ersten zwei Bytes, IPv6 auf die ersten 48 Bit. */
function np_statistik_ip_kurz(): string
{
    // Vor dem Webserver steht das CDN des Hosters; es hängt die Adresse des Besuchers hinten an X-Forwarded-For an
    $kette = array_map('trim', explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''));
    $ip = filter_var(end($kette), FILTER_VALIDATE_IP) ?: ($_SERVER['REMOTE_ADDR'] ?? '');
    $bin = @inet_pton($ip);
    if ($bin === false) {
        return '';
    }
    return bin2hex(substr($bin, 0, strlen($bin) === 4 ? 2 : 6));
}

/** Zufälliger Schlüssel, der nur für den heutigen Tag gilt. Der Schlüssel von gestern wird überschrieben. */
function np_statistik_tagesschluessel(): ?string
{
    $fh = @fopen(sys_get_temp_dir() . '/np-statistik-' . md5(__DIR__), 'c+');
    if ($fh === false || !flock($fh, LOCK_EX)) {
        return null;
    }
    @chmod(stream_get_meta_data($fh)['uri'], 0600);
    $heute = (new DateTimeImmutable('now', new DateTimeZone('Europe/Berlin')))->format('Y-m-d');
    [$tag, $schluessel] = explode(' ', (string) stream_get_contents($fh)) + ['', ''];
    if ($tag !== $heute || strlen($schluessel) !== 64) {
        $schluessel = bin2hex(random_bytes(32));
        ftruncate($fh, 0);
        rewind($fh);
        fwrite($fh, $heute . ' ' . $schluessel);
    }
    fclose($fh); // gibt auch die Sperre frei
    return $schluessel;
}

/** Antwort an den Besucher abschließen, damit er nie auf die Zählung wartet. */
function np_statistik_antwort_abschliessen(): void
{
    ignore_user_abort(true);
    if (function_exists('litespeed_finish_request')) {
        litespeed_finish_request();
    } elseif (function_exists('fastcgi_finish_request')) {
        fastcgi_finish_request();
    } else {
        flush();
    }
}

/** Einen Aufruf oder ein Ereignis an Matomo melden. $angaben: Parameter der Matomo-Tracking-API. */
function np_statistik_senden(array $angaben): void
{
    try {
        $schluessel = np_statistik_tagesschluessel();
        if ($schluessel === null || !function_exists('curl_init')) {
            error_log('statistik: nicht gezählt (Tagesschlüssel oder curl fehlt)');
            return;
        }
        $ziel = np_statistik_ziel();
        $browser = substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 500);
        $sprache = preg_match('/^[a-z]{2,3}(-[a-z]{2})?/i', $_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '', $m) ? strtolower($m[0]) : '';
        $kennung = substr(hash_hmac('sha256', np_statistik_ip_kurz() . '|' . $browser . '|' . $sprache, $schluessel), 0, 16);

        $ch = curl_init($ziel['matomo']);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => http_build_query($angaben + [
                'idsite' => $ziel['site'], 'rec' => 1, 'apiv' => 1, 'send_image' => 0, 'rand' => bin2hex(random_bytes(4)),
                'cid' => $kennung, 'ua' => $browser, 'lang' => $sprache,
            ]),
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 2,
            CURLOPT_TIMEOUT => 4,
        ]);
        curl_exec($ch);
        $code = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        if ($code < 200 || $code >= 300) {
            error_log('statistik: Matomo nicht erreicht, Antwort ' . $code);
        }
    } catch (Throwable $e) {
        error_log('statistik: Fehler ' . get_class($e));
    }
}
