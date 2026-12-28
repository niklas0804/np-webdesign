<?php
declare(strict_types=1);
/*
 * Liefert die fertig gebauten HTML-Seiten aus und zählt danach den Aufruf (statistik.php).
 * Die .htaccess leitet Seitenadressen wie / und /leistungen hierher. Bilder, Schriften und Skripte gehen weiter direkt vom Webserver raus.
 */
require __DIR__ . '/statistik.php';

$wurzel = dirname(__DIR__);
$methode = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($methode !== 'GET' && $methode !== 'HEAD') {
    http_response_code(405);
    header('Allow: GET, HEAD');
    exit;
}

$pfad = explode('?', $_SERVER['REQUEST_URI'] ?? '/', 2)[0];
$name = trim($pfad, '/') ?: 'index';
// Nur einfache Namen, also keine Punkte und kein Verlassen des Web-Ordners
$datei = preg_match('~^[a-z0-9-]+(/[a-z0-9-]+)*$~', $name) ? $wurzel . '/' . $name . '.html' : '';

header('Content-Type: text/html; charset=utf-8');
if ($datei === '' || !is_file($datei)) {
    http_response_code(404);
    if ($methode === 'GET') {
        readfile($wurzel . '/404.html');
    }
    exit;
}

// Browser fragt bei jedem Aufruf kurz nach und bekommt bei unveränderter Seite nur „304“
$geaendert = gmdate('D, d M Y H:i:s', (int) filemtime($datei)) . ' GMT';
header('Last-Modified: ' . $geaendert);
header('Cache-Control: private, no-cache');
$html = (string) file_get_contents($datei);
if (($_SERVER['HTTP_IF_MODIFIED_SINCE'] ?? '') === $geaendert) {
    http_response_code(304);
} elseif ($methode === 'GET') {
    echo $html;
}

// Nur echte Seitenaufrufe: Browser kennzeichnen sie mit „Sec-Fetch-Dest: document“, die meisten Programme und Bots nicht
if ($methode !== 'GET' || ($_SERVER['HTTP_SEC_FETCH_DEST'] ?? '') !== 'document'
    || str_contains(($_SERVER['HTTP_SEC_PURPOSE'] ?? '') . ($_SERVER['HTTP_PURPOSE'] ?? ''), 'prefetch') || !np_statistik_erlaubt()) {
    exit;
}
np_statistik_antwort_abschliessen();

$basis = 'https://' . np_statistik_ziel()['host'];
// Von der Adresse bleiben nur der Pfad und Kampagnenangaben, die Niklas selbst in Links setzt; alles andere fällt weg
$kampagne = array_filter(array_intersect_key($_GET, ['utm_source' => 1, 'utm_medium' => 1, 'utm_campaign' => 1]), 'is_string');
$kampagne = array_map(static fn (string $w): string => substr($w, 0, 100), $kampagne);
// Von der verweisenden Seite bleibt nur die Domain
$herkunft = parse_url($_SERVER['HTTP_REFERER'] ?? '');
$herkunftHost = is_array($herkunft) ? strtolower($herkunft['host'] ?? '') : '';
np_statistik_senden([
    'url' => $basis . ($name === 'index' ? '/' : '/' . $name) . ($kampagne ? '?' . http_build_query($kampagne) : ''),
    'action_name' => preg_match('~<title>(.*?)</title>~s', $html, $m) ? html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8') : $name,
    'urlref' => $herkunftHost !== '' && $herkunftHost !== np_statistik_ziel()['host'] ? 'https://' . $herkunftHost . '/' : '',
]);
