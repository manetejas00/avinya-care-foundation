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

function ecosystem_fetch_json(string $url, array $headers = []): ?array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT => 7,
        CURLOPT_HTTPHEADER => array_merge(['Accept: application/json'], $headers),
        CURLOPT_FOLLOWLOCATION => false,
    ]);
    $body = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($body === false || $code < 200 || $code >= 300) return null;
    $json = json_decode($body, true);
    return is_array($json) ? $json : null;
}

function ecosystem_map_test(array $t): array {
    return [
        'id' => (int) ($t['id'] ?? 0),
        'name' => (string) ($t['name'] ?? ''),
        'category' => (string) ($t['category'] ?? $t['category_name'] ?? 'Diagnostic test'),
        'description' => (string) ($t['description'] ?? ''),
        'price' => isset($t['price']) && is_numeric($t['price']) ? (float) $t['price'] : (isset($t['selling_amount']) && is_numeric($t['selling_amount']) ? (float) $t['selling_amount'] : null),
        'sampleType' => (string) ($t['sampleType'] ?? $t['sample_type'] ?? ''),
        'reportTurnaroundHours' => isset($t['reportTurnaroundHours']) ? (int) $t['reportTurnaroundHours'] : (isset($t['report_turnaround_hours']) ? (int) $t['report_turnaround_hours'] : null),
        'homeCollectionAvailable' => !empty($t['homeCollectionAvailable']) || !empty($t['home_collection_available']),
    ];
}

function ecosystem_map_package(array $p): array {
    return [
        'id' => (int) ($p['id'] ?? 0),
        'name' => (string) ($p['name'] ?? ''),
        'slug' => (string) ($p['slug'] ?? ''),
        'description' => (string) ($p['description'] ?? ''),
        'price' => isset($p['price']) && is_numeric($p['price']) ? (float) $p['price'] : null,
        'testCount' => isset($p['testCount']) ? (int) $p['testCount'] : (isset($p['test_count']) ? (int) $p['test_count'] : (isset($p['items']) && is_array($p['items']) ? count($p['items']) : 0)),
        'reportTurnaroundHours' => isset($p['reportTurnaroundHours']) ? (int) $p['reportTurnaroundHours'] : (isset($p['report_turnaround_hours']) ? (int) $p['report_turnaround_hours'] : null),
        'homeCollectionAvailable' => !empty($p['homeCollectionAvailable']) || !empty($p['home_collection_available']),
    ];
}

function ecosystem_unavailable(string $resource): void {
    echo json_encode(['status' => 'ok', 'source' => 'avinya-diagnostics', 'resource' => $resource, 'available' => false, 'stale' => false, 'updatedAt' => null, 'items' => []]);
}

if ($resource === 'health') {
    $healthy = $key !== '' ? ecosystem_fetch_json($base . '/api/v1/integration/health', ['X-Integration-Key: ' . $key]) : null;
    if ($healthy === null) $healthy = ecosystem_fetch_json($base . '/api/health');
    echo json_encode(['status' => $healthy !== null ? 'ok' : 'error', 'available' => $healthy !== null, 'source' => 'avinya-diagnostics']);
    exit;
}

if ($key !== '') {
    $payload = ecosystem_fetch_json($base . '/api/v1/integration/' . $resource, ['X-Integration-Key: ' . $key]);
    if (is_array($payload) && ($payload['status'] ?? '') === 'ok' && isset($payload[$resource]) && is_array($payload[$resource])) {
        $mapper = $resource === 'tests' ? 'ecosystem_map_test' : 'ecosystem_map_package';
        $items = array_map(static fn (array $item): array => $mapper($item), $payload[$resource]);
        echo json_encode(['status' => 'ok', 'source' => 'avinya-diagnostics', 'resource' => $resource, 'available' => true, 'stale' => false, 'updatedAt' => $payload['updated_at'] ?? date('c'), 'items' => $items]);
        exit;
    }
}

if ($resource === 'tests') {
    $public = ecosystem_fetch_json($base . '/api/public/tests?per_page=60&page=1');
    $raw = $public['data']['items'] ?? null;
    if (is_array($raw)) {
        echo json_encode(['status' => 'ok', 'source' => 'avinya-diagnostics', 'resource' => 'tests', 'available' => true, 'stale' => false, 'updatedAt' => date('c'), 'items' => array_map('ecosystem_map_test', $raw)]);
        exit;
    }
    ecosystem_unavailable('tests');
    exit;
}

if ($resource === 'packages') {
    $public = ecosystem_fetch_json($base . '/api/public/packages');
    $raw = $public['data'] ?? null;
    if (is_array($raw)) {
        echo json_encode(['status' => 'ok', 'source' => 'avinya-diagnostics', 'resource' => 'packages', 'available' => true, 'stale' => false, 'updatedAt' => date('c'), 'items' => array_map('ecosystem_map_package', $raw)]);
        exit;
    }
    ecosystem_unavailable('packages');
    exit;
}

ecosystem_unavailable($resource);
