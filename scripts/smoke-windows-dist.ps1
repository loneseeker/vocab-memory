$ErrorActionPreference = 'Stop'
if (-not $env:RUNNER_TEMP) {
    throw 'Run this smoke test on a disposable Windows runner.'
}

$project = Split-Path -Parent $PSScriptRoot
$package = Get-Content -LiteralPath (Join-Path $project 'package.json') -Raw | ConvertFrom-Json
$productName = $package.build.productName
$release = Join-Path $project 'release'
$testRoot = Join-Path $env:RUNNER_TEMP ("vocab-dist-" + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $testRoot | Out-Null

function Test-ApplicationStartup([string] $Executable, [string] $Profile) {
    $storeDir = Join-Path (Split-Path -Parent $Executable) 'data'
    $storePath = Join-Path $storeDir 'words.json'
    # Electron regression covers the interactive language picker. Seed a language for the unattended startup check.
    New-Item -ItemType Directory -Path $storeDir -Force | Out-Null
    [IO.File]::WriteAllText($storePath, '{"sheets":[],"settings":{"interfaceLanguage":"zh-CN","onboardingDone":true}}')
    $process = Start-Process -FilePath $Executable -ArgumentList @("--user-data-dir=`"$Profile`"") -WindowStyle Hidden -PassThru
    try {
        $deadline = [DateTime]::UtcNow.AddSeconds(35)
        do {
            Start-Sleep -Milliseconds 250
            $process.Refresh()
            if ($process.HasExited) { throw "Application exited at startup ($($process.ExitCode)): $Executable" }
            if (Test-Path -LiteralPath $storePath) {
                $store = Get-Content -LiteralPath $storePath -Raw | ConvertFrom-Json
                # An initialized sheet proves renderer-to-main IPC completed.
                if ($store.activeSheetId -and @($store.sheets).Count -gt 0) {
                    Write-Output "Application initialized its local store: $Executable"
                    return
                }
            }
        } while ([DateTime]::UtcNow -lt $deadline)
        throw "The application did not initialize its local store: $Executable"
    } finally {
        $process.Refresh()
        if (-not $process.HasExited) {
            [void]$process.CloseMainWindow()
            if (-not $process.WaitForExit(5000)) { Stop-Process -Id $process.Id -Force }
        }
    }
}

$portable = Join-Path $testRoot 'portable'
Copy-Item -LiteralPath (Join-Path $release "$productName-便携版") -Destination $portable -Recurse
Test-ApplicationStartup (Join-Path $portable "$productName.exe") (Join-Path $testRoot 'portable-profile')

$installer = Get-ChildItem -LiteralPath (Join-Path $release '安装包') -Filter '*-Setup-*.exe' |
    Select-Object -First 1
if (-not $installer) { throw 'The installer was not found.' }
$installPath = Join-Path $testRoot 'installed'
$install = Start-Process -FilePath $installer.FullName -ArgumentList "/S /D=$installPath" -WindowStyle Hidden -PassThru
if (-not $install.WaitForExit(120000)) {
    Stop-Process -Id $install.Id -Force
    throw 'The silent installation timed out.'
}
if ($install.ExitCode -ne 0) { throw "Installer exited with code $($install.ExitCode)." }
Test-ApplicationStartup (Join-Path $installPath "$productName.exe") (Join-Path $testRoot 'installed-profile')
