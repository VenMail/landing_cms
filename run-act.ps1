#!/usr/bin/env pwsh

# Windows PowerShell script to download GitHub secrets and run act
# Usage: .\run-act.ps1 [-Workflow FILE] [-SecretsFile FILE] [-AutoInstall]

param(
    [string]$GitHubToken = $env:GITHUB_TOKEN,
    [string]$Repo = $env:GITHUB_REPOSITORY,
    [string]$Workflow = ".github/workflows/deploy.yml",
    [string]$SecretsFile = ".secrets",
    [switch]$AutoInstall = $false
)

# Function to extract secrets from workflow file
function Get-WorkflowSecrets {
    param([string]$WorkflowFile)
    
    if (-not (Test-Path $WorkflowFile)) {
        Write-Error "Workflow file not found: $WorkflowFile"
        exit 1
    }
    
    Write-Host "Parsing workflow file: $WorkflowFile"
    
    $content = Get-Content $WorkflowFile -Raw
    $secrets = @()
    
    # Find all secrets references in the format ${{ secrets.SECRET_NAME }}
    $secretMatches = [regex]::Matches($content, '\${{\s*secrets\.(\w+)\s*}}')
    
    foreach ($match in $secretMatches) {
        $secretName = $match.Groups[1].Value
        if ($secretName -notin $secrets) {
            $secrets += $secretName
        }
    }
    
    # Also find secrets in env blocks
    $envMatches = [regex]::Matches($content, 'env:\s*\n(\s*\w+:\s*\${{\s*secrets\.(\w+)\s*}}\s*\n?)+')
    foreach ($match in $envMatches) {
        $envSecretMatches = [regex]::Matches($match.Value, '\${{\s*secrets\.(\w+)\s*}}')
        foreach ($envMatch in $envSecretMatches) {
            $secretName = $envMatch.Groups[1].Value
            if ($secretName -notin $secrets) {
                $secrets += $secretName
            }
        }
    }
    
    return $secrets
}

# Function to install GitHub CLI if needed
function Install-GhIfNeeded {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
        if ($AutoInstall) {
            Write-Host "GitHub CLI not found. Installing automatically..."
            $installScript = Join-Path (Split-Path $PSScriptRoot) "install-gh.ps1"
            if (Test-Path $installScript) {
                & $installScript
            } else {
                Write-Error "install-gh.ps1 not found. Please install GitHub CLI manually: https://cli.github.com/"
                exit 1
            }
        } else {
            Write-Error "GitHub CLI (gh) is not installed. Please install it first: https://cli.github.com/ or use -AutoInstall switch"
            exit 1
        }
    }
}

# Function to install act if needed
function Install-ActIfNeeded {
    if (-not (Get-Command act -ErrorAction SilentlyContinue)) {
        if ($AutoInstall) {
            Write-Host "act not found. Installing automatically..."
            $installScript = Join-Path (Split-Path $PSScriptRoot) "install-act.ps1"
            if (Test-Path $installScript) {
                & $installScript
            } else {
                Write-Error "install-act.ps1 not found. Please install act manually: https://github.com/nektos/act"
                exit 1
            }
        } else {
            Write-Error "act is not installed. Please install it first: https://github.com/nektos/act or use -AutoInstall switch"
            exit 1
        }
    }
}

# Install GitHub CLI if needed
Install-GhIfNeeded

# Get GitHub token if not provided
if (-not $GitHubToken) {
    Write-Host "Getting GitHub token from gh CLI..."
    $GitHubToken = gh auth token
    if (-not $GitHubToken) {
        Write-Error "No GitHub token found. Please run 'gh auth login' first or set GITHUB_TOKEN environment variable."
        exit 1
    }
}

# Get repository name if not provided
if (-not $Repo) {
    $Repo = git config --get remote.origin.url
    if ($Repo -match "github\.com[:/](.+?)(\.git)?$") {
        $Repo = $matches[1]
    } else {
        Write-Error "Could not determine repository name. Please set GITHUB_REPOSITORY environment variable or pass -Repo parameter."
        exit 1
    }
}

Write-Host "Repository: $Repo"
Write-Host "Downloading secrets from GitHub..."

# Extract secrets from workflow file
$requiredSecrets = Get-WorkflowSecrets -WorkflowFile $Workflow

if ($requiredSecrets.Count -eq 0) {
    Write-Host "No secrets found in workflow file."
} else {
    Write-Host "Found $($requiredSecrets.Count) secrets: $($requiredSecrets -join ', ')"
}

# Resolve secrets file path up front
$secretsFilePath = Join-Path (Get-Location) $SecretsFile

# Prefer existing secrets file if present
if (Test-Path $secretsFilePath) {
    Write-Host "Using existing secrets file: $secretsFilePath"
    $secretsContent = Get-Content -Path $secretsFilePath -ErrorAction Stop
} else {
    # Create secrets file
    $secretsContent = @()

    # Create secrets file using environment variables
    Write-Host "GitHub doesn't allow retrieving secret values via CLI/API for security reasons."
    Write-Host "Checking environment variables for secrets..."

    $secretsFound = $false

    foreach ($secretName in $requiredSecrets) {
        Write-Host "Checking for $secretName in environment variables..."
        
        # Check if secret exists as environment variable
        $envValue = Get-Item -Path "env:$secretName" -ErrorAction SilentlyContinue
        
        if ($envValue) {
            $secretValue = $envValue.Value
            $secretsContent += "$secretName=$secretValue"
            Write-Host "Found $secretName in environment variables."
            $secretsFound = $true
        } else {
            Write-Warning "$secretName not found in environment variables."
        }
    }

    if (-not $secretsFound) {
        Write-Host ""
        Write-Host "No secrets found in environment variables."
        Write-Host "Please set the following environment variables:"
        Write-Host ""
        foreach ($secretName in $requiredSecrets) {
            Write-Host "  `$env:$secretName = `"your-secret-value`""
        }
        Write-Host ""
        Write-Host "Then run the script again."
        exit 1
    }
        
        # Write secrets to file without BOM using proper .env format
    if ($secretsContent.Count -gt 0) {
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        
        [System.IO.File]::WriteAllLines($secretsFilePath, $secretsContent, $utf8NoBom)
        Write-Host "Secrets saved to $secretsFilePath"
        
        # Verify secrets file content
        Write-Host "Secrets file preview:"
        Get-Content $secretsFilePath | Select-Object -First 3
    } else {
        Write-Host "No secrets to save."
    }
}

# Install act if needed
Install-ActIfNeeded

Write-Host "Running act with workflow: $Workflow"
if ($secretsContent.Count -gt 0) {
    Write-Host "Using secrets file: $SecretsFile"
    # Run act with the downloaded secrets
    try {
        act -W $Workflow --secret-file $SecretsFile
    } catch {
        Write-Error "Failed to run act: $($_.Exception.Message)"
        exit 1
    }
} else {
    Write-Host "Running act without secrets file"
    try {
        act -W $Workflow
    } catch {
        Write-Error "Failed to run act: $($_.Exception.Message)"
        exit 1
    }
}

Write-Host "Workflow completed successfully!"
