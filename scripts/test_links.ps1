# PowerShell z natywnym uwierzytelnieniem kontem domenowym zalogowanego użytkownika
$ErrorActionPreference = "SilentlyContinue"
$dataFile = Join-Path $PSScriptRoot "..\js\data.js"
$proxyUrl = $env:HTTPS_PROXY
if (-not $proxyUrl) { $proxyUrl = "http://proxysg.corp.plusnet:80" }

Write-Host "🌐 Używane proxy: $proxyUrl" -ForegroundColor Cyan
Write-Host "🔑 Uwierzytelnienie: Konto domenowe $env:USERNAME" -ForegroundColor Cyan
Write-Host ("=" * 76)

$lines = Get-Content $dataFile
$urls = @()
$inSardinia = $false
foreach ($line in $lines) {
    if ($line -match "^\s*sardinia:\s*\{") { $inSardinia = $true }
    if ($line -match "^\s*venice:\s*\{") { $inSardinia = $false }
    if ($line -match "^\s*istria:\s*\{") { $inSardinia = $false }
    if ($inSardinia) { continue }
    if ($line -match "url:\s*'([^']+)'") {
        $u = $matches[1]
        if ($u -notmatch "transfer" -and $u -notmatch "/sardynia/") { $urls += $u }
    }
}

$failures = 0
$idx = 1
foreach ($url in $urls) {
    Write-Host ("{0,2}. {1,-52} ... " -f $idx, $url) -NoNewline
    try {
        $resp = Invoke-WebRequest -Uri $url `
            -Proxy $proxyUrl `
            -UseDefaultCredentials `
            -UserAgent "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" `
            -TimeoutSec 14

        if ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 400) {
            if ($resp.Content -match "strona nie istnieje") {
                Write-Host "❌ BŁĄD (Soft 404)" -ForegroundColor Red
                $failures++
            } else {
                Write-Host "✅ OK ($($resp.StatusCode))" -ForegroundColor Green
            }
        }
    } catch {
        Write-Host "❌ BŁĄD ($($_.Exception.Message))" -ForegroundColor Red
        $failures++
    }
    $idx++
}

Write-Host ("=" * 76)
exit $failures