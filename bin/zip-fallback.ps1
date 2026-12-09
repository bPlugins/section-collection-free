#
# Cross-spec ZIP fallback for Windows where the `zip` CLI is unavailable.
#
# Windows PowerShell 5.1's Compress-Archive writes backslash path separators
# into the archive, which violates the ZIP spec and is rejected by tools like
# Freemius ("ZIP file contains unsupported file path."). This builds the archive
# directly via System.IO.Compression so every entry uses forward slashes.
#
# Usage: powershell -File zip-fallback.ps1 -Stage <folder> -Zip <output.zip>
#
param(
	[Parameter(Mandatory = $true)][string]$Stage,
	[Parameter(Mandatory = $true)][string]$Zip
)

$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.IO.Compression | Out-Null
Add-Type -AssemblyName System.IO.Compression.FileSystem | Out-Null

if (Test-Path -LiteralPath $Zip) { Remove-Item -LiteralPath $Zip -Force }

# Entry names are relative to the staging folder's PARENT, so the archive is
# wrapped in a top-level folder (e.g. section-collection/...).
$base = Split-Path -Path $Stage -Parent
$archive = [System.IO.Compression.ZipFile]::Open($Zip, [System.IO.Compression.ZipArchiveMode]::Create)
try {
	foreach ($file in Get-ChildItem -LiteralPath $Stage -Recurse -File) {
		$rel = $file.FullName.Substring($base.Length + 1) -replace '\\', '/'
		[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
			$archive, $file.FullName, $rel,
			[System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
	}
}
finally {
	$archive.Dispose()
}
