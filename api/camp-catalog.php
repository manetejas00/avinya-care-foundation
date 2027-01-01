<?php
declare(strict_types=1);

function campCatalogFile(): string {
    if (!function_exists('storage_path')) {
        $storage = getenv('STORAGE_PATH') ?: (__DIR__ . '/../storage');
        $dir = rtrim((string) $storage, '/\\');
        if (!is_dir($dir)) @mkdir($dir, 0775, true);
        return $dir . '/camps.json';
    }
    $dir = storage_path();
    if (!is_dir($dir)) @mkdir($dir, 0775, true);
    return $dir . '/camps.json';
}

function campCatalogSeed(): array {
    $seed = __DIR__ . '/../data/seed_camps.json';
    $raw = is_file($seed) ? file_get_contents($seed) : '[]';
    $list = json_decode($raw ?: '[]', true);
    return is_array($list) ? $list : [];
}

function campCatalogList(bool $publishedOnly = true): array {
    $file = campCatalogFile();
    $raw = is_file($file) ? file_get_contents($file) : '';
    $list = $raw !== '' ? json_decode($raw, true) : null;
    if (!is_array($list)) $list = campCatalogSeed();
    $out = [];
    foreach ($list as $camp) {
        if (!is_array($camp)) continue;
        if ($publishedOnly && array_key_exists('isPublished', $camp) && $camp['isPublished'] === false) continue;
        $out[] = $camp;
    }
    return $out;
}

function campCatalogSave(array $camp): array {
    $title = trim((string) ($camp['title'] ?? ''));
    if ($title === '') throw new InvalidArgumentException('Camp title is required.');
    $id = trim((string) ($camp['id'] ?? ''));
    if ($id === '') $id = 'camp-' . date('Ymd') . '-' . bin2hex(random_bytes(3));
    $slug = trim((string) ($camp['slug'] ?? ''));
    if ($slug === '') $slug = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $title), '-')) ?: $id;
    $clean = [
        'id' => $id,
        'slug' => $slug,
        'title' => $title,
        'category' => trim((string) ($camp['category'] ?? 'Health Camp')),
        'startDate' => trim((string) ($camp['startDate'] ?? date('Y-m-d'))),
        'endDate' => trim((string) ($camp['endDate'] ?? ($camp['startDate'] ?? date('Y-m-d')))),
        'startTime' => trim((string) ($camp['startTime'] ?? '09:00')),
        'endTime' => trim((string) ($camp['endTime'] ?? '16:00')),
        'timeLabel' => trim((string) ($camp['timeLabel'] ?? '9:00 AM – 4:00 PM IST')),
        'venue' => trim((string) ($camp['venue'] ?? '')),
        'address' => trim((string) ($camp['address'] ?? '')),
        'city' => trim((string) ($camp['city'] ?? '')),
        'description' => trim((string) ($camp['description'] ?? '')),
        'services' => array_values(array_filter(array_map('trim', is_array($camp['services'] ?? null) ? $camp['services'] : []))),
        'eligibility' => array_values(array_filter(array_map('trim', is_array($camp['eligibility'] ?? null) ? $camp['eligibility'] : []))),
        'registrationNotes' => trim((string) ($camp['registrationNotes'] ?? '')),
        'formUrl' => trim((string) ($camp['formUrl'] ?? '')),
        'registrationDeadline' => trim((string) ($camp['registrationDeadline'] ?? '')),
        'registrationOpen' => (bool) ($camp['registrationOpen'] ?? true),
        'capacity' => isset($camp['capacity']) && $camp['capacity'] !== '' && $camp['capacity'] !== null ? (int) $camp['capacity'] : null,
        'statusOverride' => trim((string) ($camp['statusOverride'] ?? '')),
        'isPublished' => !array_key_exists('isPublished', $camp) || (bool) $camp['isPublished'],
        'featured' => (bool) ($camp['featured'] ?? false),
        'images' => array_values(array_filter(array_map('trim', is_array($camp['images'] ?? null) ? $camp['images'] : []))),
        'galleryCategory' => trim((string) ($camp['galleryCategory'] ?? '')),
    ];
    $list = campCatalogList(false);
    $replaced = false;
    foreach ($list as $i => $existing) {
        if (($existing['id'] ?? '') === $id) { $list[$i] = $clean; $replaced = true; break; }
    }
    if (!$replaced) $list[] = $clean;
    $file = campCatalogFile();
    $tmp = $file . '.tmp';
    if (file_put_contents($tmp, json_encode(array_values($list), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), LOCK_EX) === false) {
        throw new RuntimeException('Could not save camp.');
    }
    rename($tmp, $file);
    return $clean;
}

function campCatalogDelete(string $id): bool {
    $list = campCatalogList(false);
    $next = array_values(array_filter($list, static fn ($c) => (string) ($c['id'] ?? '') !== $id));
    if (count($next) === count($list)) return false;
    $file = campCatalogFile();
    file_put_contents($file . '.tmp', json_encode($next, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), LOCK_EX);
    rename($file . '.tmp', $file);
    return true;
}
