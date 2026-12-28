<?php
declare(strict_types=1);
/*
 * Widerspruch gegen die Besucherzählung (Datenschutzerklärung, Abschnitt „Besucherzählung“), funktioniert ohne JavaScript.
 * „aus“ setzt auf Wunsch des Besuchers das Cookie np-statistik=aus, „an“ löscht es wieder. Eine Kennung enthält es nicht.
 */
require __DIR__ . '/statistik.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit;
}
// Nur von der eigenen Seite, damit niemand anderes die Wahl ändert
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$ownHost = strtolower(explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]);
if ($origin !== '' && strtolower((string) parse_url($origin, PHP_URL_HOST)) !== $ownHost) {
    http_response_code(403);
    exit;
}
$aus = ($_POST['statistik'] ?? '') !== 'an';
setcookie(NP_STATISTIK_COOKIE, $aus ? 'aus' : '', [
    'expires' => $aus ? time() + 395 * 86400 : 1, // rund 13 Monate, viele Browser kürzen längere Laufzeiten
    'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax',
]);
header('Location: /datenschutz#statistik-' . ($aus ? 'aus' : 'an'), true, 303);
