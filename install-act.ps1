#!/usr/bin/env pwsh

# Windows PowerShell script to install nektos/act
# Usage: .\install-act.ps1

param(
    [string]$Version = "latest",
    [switch]$Force = $false
)

Write-Host "Installing nektos/act for Windows..."

# Check if act is already installed
if (Get-Command act -ErrorAction SilentlyContinue) {
    if ($Force) {
        Write-Host "act is already installed. Force reinstalling..."
    } else {
        Write-Host "act is already installed. Use -Force to reinstall."
        exit 0
    }
}

# Determine architecture
$arch = if ($env:PROCESSOR_ARCHITECTURE -eq "AMD64") { "amd64" } else { "386" }

# Get latest version if not specified
if ($Version -eq "latest") {
    Write-Host "Getting latest act version..."
    try {
        $releaseInfo = Invoke-RestMethod -Uri "https://api.github.com/repos/nektos/act/releases/latest" -Headers @{
            "Accept" = "application/vnd.github.v3+json"
            "User-Agent" = "install-act-script"
        }
        $Version = $releaseInfo.tag_name -replace '^v', ''
    } catch {
        Write-Error "Failed to get latest version: $($_.Exception.Message)"
        exit 1
    }
}

# Download URL
$downloadUrl = "https://github.com/nektos/act/releases/download/v$Version/act_Windows_$arch.zip"
$zipPath = Join-Path $env:TEMP "act_$Version.zip"
$extractPath = Join-Path $env:TEMP "act_$Version"

# Check if scoop is available (preferred method)
if (Get-Command scoop -ErrorAction SilentlyContinue) {
    Write-Host "Installing act via scoop..."
    try {
        scoop bucket add main
        scoop install act
        Write-Host "act installed successfully via scoop!"
        exit 0
    } catch {
        Write-Warning "Scoop installation failed, falling back to manual installation..."
    }
}

# Manual installation
Write-Host "Downloading act from: $downloadUrl"

try {
    # Download the zip file
    Invoke-WebRequest -Uri $downloadUrl -OutFile $zipPath -UseBasicParsing
    
    # Create extraction directory
    if (Test-Path $extractPath) {
        Remove-Item $extractPath -Recurse -Force
    }
    New-Item -ItemType Directory -Path $extractPath -Force | Out-Null
    
    # Extract the zip file
    Expand-Archive -Path $zipPath -DestinationPath $extractPath -Force
    
    # Find the act executable
    $actExe = Get-ChildItem -Path $extractPath -Filter "act.exe" -Recurse | Select-Object -First 1
    
    if (-not $actExe) {
        Write-Error "act.exe not found in extracted files"
        exit 1
    }
    
    # Create destination directory if it doesn't exist
    $destDir = Join-Path $env:USERPROFILE "bin"
    if (-not (Test-Path $destDir)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    }
    
    # Copy act.exe to destination
    $destPath = Join-Path $destDir "act.exe"
    Copy-Item $actExe.FullName $destPath -Force
    
    # Add to PATH if not already there
    $userPath = [Environment]::GetEnvironmentVariable("PATH", "User")
    if ($userPath -notlike "*$destDir*") {
        Write-Host "Adding $destDir to user PATH..."
        $newPath = $userPath + ";" + $destDir
        [Environment]::SetEnvironmentVariable("PATH", $newPath, "User")
        Write-Host "PATH updated. You may need to restart your terminal."
    }
    
    # Cleanup
    Remove-Item $zipPath -Force
    Remove-Item $extractPath -Recurse -Force
    
    Write-Host "act installed successfully to: $destPath"
    Write-Host "Version: $(act --version)"
    
} catch {
    Write-Error "Installation failed: $($_.Exception.Message)"
    exit 1
}
