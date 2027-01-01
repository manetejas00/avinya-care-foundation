<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

require_once __DIR__ . '/camp-catalog.php';

try {
    echo json_encode([
        'status' => 'ok',
        'updatedAt' => date('c'),
        'camps' => campCatalogList(true),
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
} catch (Throwable $error) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Unable to load camps.']);
}
