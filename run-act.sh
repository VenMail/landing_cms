#!/bin/bash

# Bash script to download GitHub secrets and run act
# Usage: ./run-act.sh [OPTIONS]

set -euo pipefail

# Default values
GITHUB_TOKEN="${GITHUB_TOKEN:-}"
REPO="${GITHUB_REPOSITORY:-}"
WORKFLOW=".github/workflows/deploy.yml"
SECRETS_FILE=".secrets"
AUTO_INSTALL=false

# Function to display usage
usage() {
    echo "Usage: $0 [OPTIONS]"
    echo "Options:"
    echo "  -t, --token TOKEN      GitHub token (default: \$GITHUB_TOKEN)"
    echo "  -r, --repo REPO        Repository name (default: auto-detect)"
    echo "  -w, --workflow FILE    Workflow file (default: $WORKFLOW)"
    echo "  -s, --secrets FILE     Secrets file (default: $SECRETS_FILE)"
    echo "  -a, --auto-install    Auto-install act if not found"
    echo "  -h, --help             Show this help message"
    exit 1
}

# Function to extract secrets from workflow file
extract_workflow_secrets() {
    local workflow_file="$1"
    
    if [[ ! -f "$workflow_file" ]]; then
        echo "Error: Workflow file not found: $workflow_file" >&2
        exit 1
    fi
    
    echo "Parsing workflow file: $workflow_file"
    
    # Extract all secrets references using grep and sed
    local secrets
    secrets=$(grep -oE '\${{\s*secrets\.[A-Za-z0-9_]+\s*}}' "$workflow_file" | \
             sed -E 's/\${{\s*secrets\.([A-Za-z0-9_]+)\s*}}/\1/' | \
             sort -u || true)
    
    if [[ -z "$secrets" ]]; then
        echo "No secrets found in workflow file."
        return
    fi
    
    echo "Found $(echo "$secrets" | wc -l) secrets: $(echo "$secrets" | tr '\n' ' ')"
    echo "$secrets"
}

# Function to install GitHub CLI if needed
install_gh_if_needed() {
    if ! command -v gh &> /dev/null; then
        if [[ "$AUTO_INSTALL" == "true" ]]; then
            echo "GitHub CLI not found. Installing automatically..."
            local install_script
            install_script="$(dirname "${BASH_SOURCE[0]}")/install-gh.sh"
            if [[ -f "$install_script" ]]; then
                bash "$install_script"
            else
                echo "Error: install-gh.sh not found. Please install GitHub CLI manually: https://cli.github.com/" >&2
                exit 1
            fi
        else
            echo "Error: GitHub CLI is not installed. Please install it first: https://cli.github.com/ or use --auto-install" >&2
            exit 1
        fi
    fi
}

# Function to install act if needed
install_act_if_needed() {
    if ! command -v act &> /dev/null; then
        if [[ "$AUTO_INSTALL" == "true" ]]; then
            echo "act not found. Installing automatically..."
            local install_script
            install_script="$(dirname "${BASH_SOURCE[0]}")/install-act.sh"
            if [[ -f "$install_script" ]]; then
                bash "$install_script"
            else
                echo "Error: install-act.sh not found. Please install act manually: https://github.com/nektos/act" >&2
                exit 1
            fi
        else
            echo "Error: act is not installed. Please install it first: https://github.com/nektos/act or use --auto-install" >&2
            exit 1
        fi
    fi
}

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -t|--token)
            GITHUB_TOKEN="$2"
            shift 2
            ;;
        -r|--repo)
            REPO="$2"
            shift 2
            ;;
        -w|--workflow)
            WORKFLOW="$2"
            shift 2
            ;;
        -s|--secrets)
            SECRETS_FILE="$2"
            shift 2
            ;;
        -a|--auto-install)
            AUTO_INSTALL=true
            shift
            ;;
        -h|--help)
            usage
            ;;
        *)
            echo "Unknown option: $1"
            usage
            ;;
    esac
done

# Install GitHub CLI if needed
install_gh_if_needed

# Get GitHub token if not provided
if [[ -z "$GITHUB_TOKEN" ]]; then
    echo "Getting GitHub token from gh CLI..."
    GITHUB_TOKEN=$(gh auth token 2>/dev/null || true)
    if [[ -z "$GITHUB_TOKEN" ]]; then
        echo "Error: No GitHub token found. Please run 'gh auth login' first or set GITHUB_TOKEN environment variable." >&2
        exit 1
    fi
fi

# Get repository name if not provided
if [[ -z "$REPO" ]]; then
    REPO=$(git config --get remote.origin.url 2>/dev/null || true)
    if [[ "$REPO" =~ github\.com[:/](.+?)(\.git)?$ ]]; then
        REPO="${BASH_REMATCH[1]}"
    else
        echo "Error: Could not determine repository name. Please set GITHUB_REPOSITORY environment variable or pass -r parameter."
        exit 1
    fi
fi

echo "Repository: $REPO"
echo "Downloading secrets from GitHub..."

# Extract secrets from workflow file
required_secrets
required_secrets=$(extract_workflow_secrets "$WORKFLOW")

if [[ -z "$required_secrets" ]]; then
    echo "No secrets found in workflow file."
else
    echo "Found secrets: $(echo "$required_secrets" | tr '\n' ' ')"
fi

# Create temporary secrets file
> "$SECRETS_FILE"

# Download each required secret
while IFS= read -r secret_name; do
    [[ -z "$secret_name" ]] && continue
    
    echo "Downloading secret: $secret_name"
    
    # Use GitHub CLI to get secret value
    secret_value
    secret_value=$(gh secret view "$secret_name" --repo "$REPO" 2>/dev/null || echo "")
    
    if [[ -z "$secret_value" ]]; then
        echo "Warning: Secret $secret_name not found or no access. Skipping..."
        continue
    fi
    
    # Add to secrets file
    echo "$secret_name=$secret_value" >> "$SECRETS_FILE"
done <<< "$required_secrets"

echo "Secrets saved to $SECRETS_FILE"

# Install act if needed
install_act_if_needed

echo "Running act with workflow: $WORKFLOW"
if [[ -s "$SECRETS_FILE" ]]; then
    echo "Using secrets file: $SECRETS_FILE"
    # Run act with the downloaded secrets
    if ! act -W "$WORKFLOW" --secret-file "$SECRETS_FILE"; then
        echo "Error: Failed to run act"
        exit 1
    fi
else
    echo "Running act without secrets file"
    if ! act -W "$WORKFLOW"; then
        echo "Error: Failed to run act"
        exit 1
    fi
fi

echo "Workflow completed successfully!"
