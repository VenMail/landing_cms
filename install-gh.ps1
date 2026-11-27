#!/usr/bin/env pwsh

# Windows PowerShell script to install GitHub CLI
# Usage: .\install-gh.ps1

param(
    [string]$Version = "latest",
    [switch]$Force = $false
)

Write-Host "Installing GitHub CLI (gh) for Windows..."

# Check if gh is already installed
if (Get-Command gh -ErrorAction SilentlyContinue) {
    if ($Force) {
        Write-Host "GitHub CLI is already installed. Force reinstalling..."
    } else {
        Write-Host "GitHub CLI is already installed. Use -Force to reinstall."
        exit 0
    }
}

# Check if scoop is available (preferred method)
if (Get-Command scoop -ErrorAction SilentlyContinue) {
    Write-Host "Installing GitHub CLI via scoop..."
    try {
        scoop bucket add main
        scoop install gh
        Write-Host "GitHub CLI installed successfully via scoop!"
        Write-Host "Please run 'gh auth login' to authenticate."
        exit 0
    } catch {
        Write-Warning "Scoop installation failed, falling back to manual installation..."
    }
}

# Check if winget is available (alternative method)
if (Get-Command winget -ErrorAction SilentlyContinue) {
    Write-Host "Installing GitHub CLI via winget..."
    try {
        winget install --id GitHub.cli
        Write-Host "GitHub CLI installed successfully via winget!"
        Write-Host "Please run 'gh auth login' to authenticate."
        exit 0
    } catch {
        Write-Warning "Winget installation failed, falling back to manual installation..."
    }
}

# Manual installation
Write-Host "Performing manual installation..."

# Get latest version if not specified
if ($Version -eq "latest") {
    Write-Host "Getting latest GitHub CLI version..."
    try {
        $releaseInfo = Invoke-RestMethod -Uri "https://api.github.com/repos/cli/cli/releases/latest" -Headers @{
            "Accept" = "application/vnd.github.v3+json"
            "User-Agent" = "install-gh-script"
        }
        $Version = $releaseInfo.tag_name -replace '^v', ''
    } catch {
        Write-Error "Failed to get latest version: $($_.Exception.Message)"
        exit 1
    }
}

# Determine architecture
$arch = if ($env:PROCESSOR_ARCHITECTURE -eq "AMD64") { "amd64" } else { "386" }

# Download URL
$downloadUrl = "https://github.com/cli/cli/releases/download/v$Version/gh_${Version}_windows_${arch}.zip"
$zipPath = Join-Path $env:TEMP "gh_${Version}_windows_${arch}.zip"
$extractPath = Join-Path $env:TEMP "gh_${Version}"

Write-Host "Downloading GitHub CLI from: $downloadUrl"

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
    
    # Find the gh executable
    $ghExe = Get-ChildItem -Path $extractPath -Filter "gh.exe" -Recurse | Select-Object -First 1
    
    if (-not $ghExe) {
        Write-Error "gh.exe not found in extracted files"
        exit 1
    }
    
    # Create destination directory if it doesn't exist
    $destDir = Join-Path $env:USERPROFILE "bin"
    if (-not (Test-Path $destDir)) {
        New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    }
    
    # Copy gh.exe to destination
    $destPath = Join-Path $destDir "gh.exe"
    Copy-Item $ghExe.FullName $destPath -Force
    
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
    
    Write-Host "GitHub CLI installed successfully to: $destPath"
    Write-Host "Version: $(gh --version)"
    Write-Host "Please run 'gh auth login' to authenticate."
    
} catch {
    Write-Error "Installation failed: $($_.Exception.Message)"
    exit 1
}
