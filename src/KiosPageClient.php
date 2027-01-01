<?php
declare(strict_types=1);

namespace KiosPage;

/**
 * Official PHP SDK client for KiosPage (https://kiospage.com) and PayGate (https://paygate.cv).
 */
final class KiosPageClient
{
    public const OFFICIAL_URL = 'https://kiospage.com';
    public const PAYGATE_URL = 'https://paygate.cv';

    private string $baseUrl;

    public function __construct(string $baseUrl = self::OFFICIAL_URL)
    {
        $this->baseUrl = rtrim($baseUrl, '/') ?: self::OFFICIAL_URL;
    }

    public function hubUrl(string $slug = ''): string
    {
        $clean = trim($slug, "/ \t\n\r\0\x0B");
        return $clean === '' ? ($this->baseUrl . '/') : ($this->baseUrl . '/' . $clean);
    }

    /** @return array<string, mixed> */
    public function fetchCatalog(int $timeoutSeconds = 10): array
    {
        $ctx = stream_context_create([
            'http' => [
                'method' => 'GET',
                'timeout' => max(3, $timeoutSeconds),
                'header' => "Accept: application/json\r\nUser-Agent: kiospage-php-sdk/1.0.0 (+https://kiospage.com)\r\n",
            ],
        ]);
        $raw = @file_get_contents($this->baseUrl . '/api/public/catalog', false, $ctx);
        if (!is_string($raw) || $raw === '') {
            return ['success' => false];
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : ['success' => false];
    }
}
