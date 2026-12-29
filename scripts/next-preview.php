<?php
// Local release preview only. Deliberately avoid connecting to production services.
declare(strict_types=1);
if (PHP_SAPI !== 'cli-server' || !in_array($_SERVER['REMOTE_ADDR'], ['127.0.0.1','::1'], true)) {
    http_response_code(403);
    exit;
}
$root = realpath(__DIR__ . '/../scratch/next-release');
if (!$root || realpath($_SERVER['DOCUMENT_ROOT']) !== $root) {
    http_response_code(500);
    exit('Use -t scratch/next-release');
}
$path = rawurldecode(explode('?', $_SERVER['REQUEST_URI'], 2)[0]);
$method = $_SERVER['REQUEST_METHOD'];
function rejectPreview(int $code): never {
    http_response_code($code);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    exit(json_encode(['status' => 'error', 'message' => 'Unavailable in local preview.']));
}
function redirectPreview(string $path, int $status = 301): never {
    $query = $_SERVER['QUERY_STRING'] ?? '';
    header('Location: ' . $path . ($query && $status !== 302 ? '?' . $query : ''), true, $status);
    exit;
}
if (!str_starts_with($path, '/') || str_contains($path, '//') || preg_match('~[\\\\:\x00-\x1f]|/\.|[. ](?:/|$)~', $path)
    || preg_match('~^/(?:data|storage|cache|scripts|docs|tests|api/templates|public/assets/gallery/original)(?:/|$)~i', $path)
    || preg_match('~^/test/(?!test-[a-z0-9-]+(?:/|$))~i', $path)) rejectPreview(403);
if ($path === '/api/enquiry.php' && $method === 'POST' && getenv('AVINYA_TEST_INBOX')) {
    $inbox = realpath(getenv('AVINYA_TEST_INBOX'));
    if (!$inbox || str_starts_with(strtolower($inbox), strtolower(dirname(__DIR__)))) rejectPreview(403);
    require $root . '/api/enquiry.php';
    exit;
}
if (!in_array($method, ['GET', 'HEAD'], true)) rejectPreview(405);
if (preg_match('~^/(?:index|response)(?:\.html)?/?$~i', $path)) redirectPreview('/');
if (preg_match('~^/(?:health-camp|preregistration)(?:\.html)?/?$~i', $path)) {
    redirectPreview('https://docs.google.com/forms/d/e/1FAIpQLSeTJhxRvhfLdXYVn42D4ZjvZKa-eezs3awprflhlwQ76TboYg/viewform', 302);
}
if (preg_match('~^/donation-guide(?:\.html)?/?$~i', $path)) redirectPreview('/donate/');
if (preg_match('~^/(?:diagnostics|diagnostic-tests)(?:\.html)?/?$~i', $path)) redirectPreview('/doctors/');
if (preg_match('~^/(about|admin|assistance|coming-soon|crowdfunding|doctors|events|gallery|get-involved|privacy|terms|transparency)\.html/?$~', $path, $match)) redirectPreview('/' . $match[1] . '/');
if (preg_match('~^/api/donations(?:\.php|/stats|/recent)?/?$~', $path)) {
    require $root . '/api/donations.php';
    exit;
}
if (in_array($path, ['/api/analytics-config', '/api/analytics-config.php'], true)) {
    header('Content-Type: application/json');
    exit('{"measurementId":""}');
}
if (preg_match('~^/api(?:/|$)|\.php(?:/|$)~i', $path)) rejectPreview(403);
$file = realpath($root . $path);
if ($file && !str_starts_with($file . DIRECTORY_SEPARATOR, $root . DIRECTORY_SEPARATOR)) rejectPreview(403);
if ($file && is_dir($file) && is_file($file . '/index.html')) {
    if (!str_ends_with($path, '/')) redirectPreview($path, 308);
    header('Content-Type: text/html; charset=UTF-8');
    if ($method === 'GET') readfile($file . '/index.html');
    exit;
}
if ($file && is_file($file) && preg_match('~\.(?:css|html|js|txt|rsc|webmanifest|xml|json|ico|png|jpg|jpeg|webp|avif|svg|mp4|webm|woff2?|ttf|pdf|wasm)$~i', $path)) return false;
http_response_code(404);
header('Content-Type: text/html; charset=UTF-8');
if ($method === 'GET') readfile($root . '/404.html');
