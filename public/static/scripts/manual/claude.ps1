# Windows PowerShell 5.1 / PowerShell 7. Only change the user-level Claude Code settings.
param([Parameter(Mandatory)][string]$Model)
$ErrorActionPreference = 'Stop'
$dir = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $env:USERPROFILE '.claude' }
$path = Join-Path $dir 'settings.json'
$settings = [pscustomobject]@{}
if (Test-Path -LiteralPath $path) {
    $file = Get-Item -LiteralPath $path -Force
    if ($file.LinkType) { throw 'Refusing to overwrite a linked settings.json.' }
    $json = [IO.File]::ReadAllText($file.FullName)
    if ($json.Trim()) {
        try {
            if (!$json.TrimStart().StartsWith('{')) { throw }
            $settings = ConvertFrom-Json -InputObject $json
        } catch { throw 'Cannot read settings.json. Check the JSON syntax first.' }
    }
}
if ($null -eq $settings.env) {
    $settings | Add-Member -NotePropertyName env -NotePropertyValue ([pscustomobject]@{}) -Force
}
if ($settings.env -isnot [pscustomobject]) { throw 'Expected an object in settings.json under env.' }

$secret = Read-Host 'ALZ API Key (hidden)' -AsSecureString
$token = [Net.NetworkCredential]::new('', $secret).Password.Trim()
if (!$token -or $token -match '\s') { throw 'Invalid API Key. No changes made.' }

$updates = @{
    ANTHROPIC_BASE_URL = 'https://api.alz-ai.cn'
    ANTHROPIC_MODEL = $Model
    ANTHROPIC_AUTH_TOKEN = $token
}
$settings.env | Add-Member -NotePropertyMembers $updates -Force
$output = ConvertTo-Json -InputObject $settings -Depth 100
[IO.Directory]::CreateDirectory($dir) | Out-Null
$tmp = Join-Path $dir ([IO.Path]::GetRandomFileName())
try {
    [IO.File]::WriteAllText($tmp, $output, [Text.UTF8Encoding]::new($false))
    if ([IO.File]::Exists($path)) {
        [IO.File]::Replace($tmp, $path, "$path.bak")
    } else {
        [IO.File]::Move($tmp, $path)
    }
} finally {
    [IO.File]::Delete($tmp)
}
Write-Host "Claude Code ready: $Model ($path)"
