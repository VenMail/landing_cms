#!/bin/bash

# Bash script to install GitHub CLI
# Usage: ./install-gh.sh [VERSION]

set -euo pipefail

VERSION="${1:-latest}"
FORCE_INSTALL="${FORCE_INSTALL:-false}"

echo "Installing GitHub CLI (gh)..."

# Check if gh is already installed
if command -v gh &> /dev/null; then
    if [[ "$FORCE_INSTALL" == "true" ]]; then
        echo "GitHub CLI is already installed. Force reinstalling..."
    else
        echo "GitHub CLI is already installed. Use FORCE_INSTALL=true to reinstall."
        exit 0
    fi
fi

# Detect OS and architecture
detect_os_arch() {
    local os=""
    local arch=""
    
    case "$(uname -s)" in
        Linux*)  os="linux" ;;
        Darwin*) os="macos" ;;
        *)       echo "Unsupported OS: $(uname -s)"; exit 1 ;;
    esac
    
    case "$(uname -m)" in
        x86_64) arch="amd64" ;;
        aarch64|arm64) arch="arm64" ;;
        arm*)   arch="armv6" ;;
        *)      echo "Unsupported architecture: $(uname -m)"; exit 1 ;;
    esac
    
    echo "$os-$arch"
}

OS_ARCH=$(detect_os_arch)
echo "Detected platform: $OS_ARCH"

# Get latest version if not specified
if [[ "$VERSION" == "latest" ]]; then
    echo "Getting latest GitHub CLI version..."
    VERSION=$(curl -s https://api.github.com/repos/cli/cli/releases/latest | grep '"tag_name"' | sed -E 's/.*"tag_name": ?"v?([^"]+).*/\1/')
    if [[ -z "$VERSION" ]]; then
        echo "Failed to get latest version"
        exit 1
    fi
fi

echo "Installing GitHub CLI version: $VERSION"

# Try package manager first
if command -v apt-get &> /dev/null; then
    echo "Installing via apt-get..."
    curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
    sudo apt-get update
    sudo apt-get install gh
    echo "GitHub CLI installed via apt-get!"
    echo "Please run 'gh auth login' to authenticate."
    exit 0
elif command -v yum &> /dev/null; then
    echo "Installing via yum..."
    sudo yum install -y dnf-plugins-core
    sudo dnf config-manager --add-repo https://cli.github.com/packages/rpm/gh-cli.repo
    sudo yum install gh
    echo "GitHub CLI installed via yum!"
    echo "Please run 'gh auth login' to authenticate."
    exit 0
elif command -v brew &> /dev/null; then
    echo "Installing via Homebrew..."
    brew install gh
    echo "GitHub CLI installed via Homebrew!"
    echo "Please run 'gh auth login' to authenticate."
    exit 0
fi

# Manual installation
echo "Performing manual installation..."

# Download URL
DOWNLOAD_URL="https://github.com/cli/cli/releases/download/v$VERSION/gh_${Version}_${OS_ARCH}.tar.gz"
TEMP_DIR=$(mktemp -d)
ARCHIVE_PATH="$TEMP_DIR/gh.tar.gz"

echo "Downloading from: $DOWNLOAD_URL"

# Download and install
if command -v curl &> /dev/null; then
    curl -L -o "$ARCHIVE_PATH" "$DOWNLOAD_URL"
elif command -v wget &> /dev/null; then
    wget -O "$ARCHIVE_PATH" "$DOWNLOAD_URL"
else
    echo "Error: Neither curl nor wget is available"
    exit 1
fi

# Extract and install
cd "$TEMP_DIR"
tar -xzf "$ARCHIVE_PATH"

# Find the gh binary
GH_BINARY=$(find . -name "gh" -type f | head -n 1)
if [[ -z "$GH_BINARY" ]]; then
    echo "Error: gh binary not found in archive"
    exit 1
fi

# Install to user bin directory
INSTALL_DIR="$HOME/.local/bin"
if [[ ! -d "$INSTALL_DIR" ]]; then
    mkdir -p "$INSTALL_DIR"
fi

chmod +x "$GH_BINARY"
mv "$GH_BINARY" "$INSTALL_DIR/gh"

# Add to PATH if not already there
if [[ ":$PATH:" != *":$INSTALL_DIR:"* ]]; then
    echo "Adding $INSTALL_DIR to PATH..."
    echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.bashrc"
    echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.zshrc" 2>/dev/null || true
    echo "PATH updated. You may need to restart your shell or run: export PATH=\"\$HOME/.local/bin:\$PATH\""
fi

# Cleanup
rm -rf "$TEMP_DIR"

echo "GitHub CLI installed successfully to: $INSTALL_DIR/gh"
echo "Version: $(gh --version)"
echo "Please run 'gh auth login' to authenticate."
