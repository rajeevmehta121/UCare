[CmdletBinding()]
param(
    [switch]$SkipTests,
    [switch]$SkipValidation,
    [switch]$NoStart
)

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$uiPath = Join-Path $root 'UI'
$apiPath = Join-Path $root 'API'
$uiPort = 4309
$apiPort = 50009

function Write-Step {
    param([string]$Message)
    Write-Host ""
    Write-Host "==> $Message" -ForegroundColor Cyan
}

function Stop-PortListeners {
    param([int[]]$Ports)

    foreach ($port in $Ports) {
        $listeners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
            Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($pidValue in $listeners) {
            try {
                Stop-Process -Id $pidValue -Force -ErrorAction Stop
                Write-Host "Stopped process $pidValue on port $port"
            } catch {
                Write-Warning "Failed to stop process ${pidValue} on port ${port}: $($_.Exception.Message)"
            }
        }
    }
}

function Invoke-Step {
    param(
        [string]$Command,
        [string]$WorkingDirectory
    )

    Push-Location $WorkingDirectory
    try {
        Invoke-Expression $Command
        if ($LASTEXITCODE -ne 0) {
            throw "Command failed with exit code ${LASTEXITCODE}: $Command"
        }
    } finally {
        Pop-Location
    }
}

function Start-BackgroundProcess {
    param(
        [string]$WorkingDirectory,
        [string]$Command,
        [string]$StdOutLog,
        [string]$StdErrLog
    )

    if (Test-Path $StdOutLog) { Remove-Item -LiteralPath $StdOutLog -Force }
    if (Test-Path $StdErrLog) { Remove-Item -LiteralPath $StdErrLog -Force }

    Start-Process -FilePath "powershell.exe" `
        -ArgumentList @(
            '-NoProfile',
            '-ExecutionPolicy', 'Bypass',
            '-Command', $Command
        ) `
        -WorkingDirectory $WorkingDirectory `
        -RedirectStandardOutput $StdOutLog `
        -RedirectStandardError $StdErrLog `
        -WindowStyle Hidden | Out-Null
}

function Wait-ForHttp {
    param(
        [string]$Url,
        [int]$TimeoutSeconds = 90
    )

    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        try {
            $response = Invoke-WebRequest -UseBasicParsing $Url -TimeoutSec 5
            if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 500) {
                return $response
            }
        } catch {
            Start-Sleep -Seconds 2
        }
    }

    throw "Timed out waiting for $Url"
}

Write-Step "Generating governed Angular requirements"
Invoke-Step -WorkingDirectory $uiPath -Command 'npm run generate:requirements'

if (-not $SkipValidation) {
    Write-Step "Running Angular validation"
    Invoke-Step -WorkingDirectory $uiPath -Command 'npm run lint'
    Invoke-Step -WorkingDirectory $uiPath -Command 'npm run seed:validate'
    Invoke-Step -WorkingDirectory $uiPath -Command 'npm run screen-spec:validate'
    Invoke-Step -WorkingDirectory $uiPath -Command 'npm run architecture:validate'
}

Write-Step "Building Angular UI"
Invoke-Step -WorkingDirectory $uiPath -Command 'npm run build'

Write-Step "Building .NET API"
Stop-PortListeners -Ports @($apiPort)
Invoke-Step -WorkingDirectory $apiPath -Command 'dotnet build'

if (-not $SkipTests) {
    Write-Step "Running focused UI tests"
    Invoke-Step -WorkingDirectory $uiPath -Command 'npm run test:ci'
}

if ($NoStart) {
    Write-Step "Compilation complete; service restart skipped"
    exit 0
}

Write-Step "Restarting UI and API"
Stop-PortListeners -Ports @($uiPort, $apiPort)

$uiLog = Join-Path $uiPath 'ui-4309.log'
$uiErrLog = Join-Path $uiPath 'ui-4309.err.log'
$apiLog = Join-Path $apiPath 'api-50009.log'
$apiErrLog = Join-Path $apiPath 'api-50009.err.log'

Start-BackgroundProcess `
    -WorkingDirectory $apiPath `
    -Command 'npm start' `
    -StdOutLog $apiLog `
    -StdErrLog $apiErrLog

Start-BackgroundProcess `
    -WorkingDirectory $uiPath `
    -Command 'npm start' `
    -StdOutLog $uiLog `
    -StdErrLog $uiErrLog

Write-Step "Waiting for services"
$uiResponse = Wait-ForHttp -Url "http://localhost:$uiPort/admin"
$apiResponse = Wait-ForHttp -Url "http://127.0.0.1:$apiPort/api/admin/users?tenantId=tenant-sunrise"

Write-Step "Ready"
Write-Host "UI  : http://localhost:$uiPort/admin ($($uiResponse.StatusCode))"
Write-Host "API : http://127.0.0.1:$apiPort/api/admin/users?tenantId=tenant-sunrise ($($apiResponse.StatusCode))"
Write-Host "Logs:"
Write-Host "  UI  stdout: $uiLog"
Write-Host "  UI  stderr: $uiErrLog"
Write-Host "  API stdout: $apiLog"
Write-Host "  API stderr: $apiErrLog"
