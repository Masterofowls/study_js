param(
  [int]$Port = 9000
)

$inUse = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if ($inUse) {
  Write-Error "Port $Port is already in use."
  exit 1
}

npm run dev
