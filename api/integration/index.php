<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$resource = strtolower(trim((string) ($_GET['resource'] ?? 'health')));
if (!in_array($resource, ['health', 'tests', 'packages'], true)) {
    http_response_code(404);
    echo json_encode(['status' => 'error', 'message' => 'Unknown integration resource.']);
    exit;
}

$base = rtrim(trim((string) (getenv('DIAGNOSTICS_API_BASE_URL') ?: 'https://diagnostics.avinyacarefoundation.org')), '/');
$key = trim((string) (getenv('DIAGNOSTICS_INTEGRATION_KEY') ?: ''));
if ($key === '') {
    http_response_code(503);
    echo json_encode(['status' => 'error', 'available' => false, 'items' => [], 'message' => 'Diagnostics integration is not configured.']);
    exit;
}

$url = $base . '/api/v1/integration/' . $resource;
$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 4,
    CURLOPT_TIMEOUT => 6,
    CURLOPT_HTTPHEADER => ['Accept: application/json', 'X-Integration-Key: ' . $key],
    CURLOPT_FOLLOWLOCATION => false,
]);
$body = curl_exec($ch);
$code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($body === false || $code < 200 || $code >= 300) {
    echo json_encode(['status' => 'ok', 'source' => 'avinya-diagnostics', 'resource' => $resource, 'available' => false, 'stale' => false, 'updatedAt' => null, 'items' => []]);
    exit;
}

$payload = json_decode($body, true);
if (!is_array($payload) || ($payload['status'] ?? '') !== 'ok' || !isset($payload[$resource]) || !is_array($payload[$resource])) {
    echo json_encode(['status' => 'ok', 'source' => 'avinya-diagnostics', 'resource' => $resource, 'available' => false, 'stale' => false, 'updatedAt' => null, 'items' => []]);
    exit;
}

$transform = static function (string $kind, array $item): array {
    if ($kind === 'tests') {
        return [
            'id' => (int) ($item['id'] ?? 0),
            'name' => (string) ($item['name'] ?? ''),
            'category' => (string) ($item['category'] ?? 'Diagnostic test'),
            'description' => (string) ($item['description'] ?? ''),
            'price' => isset($item['price']) && is_numeric($item['price']) ? (float) $item['price'] : null,
            'sampleType' => (string) ($item['sample_type'] ?? ''),
            'reportTurnaroundHours' => isset($item['report_turnaround_hours']) ? (int) $item['report_turnaround_hours'] : null,
            'homeCollectionAvailable' => !empty($item['home_collection_available']),
        ];
    }
    return [
        'id' => (int) ($item['id'] ?? 0),
        'name' => (string) ($item['name'] ?? ''),
        'slug' => (string) ($item['slug'] ?? ''),
        'description' => (string) ($item['description'] ?? ''),
        'price' => isset($item['price']) && is_numeric($item['price']) ? (float) $item['price'] : null,
        'testCount' => (int) ($item['test_count'] ?? 0),
        'reportTurnaroundHours' => isset($item['report_turnaround_hours']) ? (int) $item['report_turnaround_hours'] : null,
        'homeCollectionAvailable' => !empty($item['home_collection_available']),
    ];
};

$items = array_map(static fn (array $item): array => $transform($resource, $item), $payload[$resource]);
echo json_encode([
    'status' => 'ok',
    'source' => 'avinya-diagnostics',
    'resource' => $resource,
    'available' => true,
    'stale' => false,
    'updatedAt' => $payload['updated_at'] ?? date('c'),
    'items' => $items,
]);