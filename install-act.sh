#!/bin/bash

# Bash script to install nektos/act
# Usage: ./install-act.sh [VERSION]

set -euo pipefail

VERSION="${1:-latest}"
FORCE_INSTALL="${FORCE_INSTALL:-false}"

echo "Installing nektos/act..."

# Check if act is already installed
if command -v act &> /dev/null; then
    if [[ "$FORCE_INSTALL" == "true" ]]; then
        echo "act is already installed. Force reinstalling..."
    else
        echo "act is already installed. Use FORCE_INSTALL=true to reinstall."
        exit 0
    fi
fi

# Detect OS and architecture
detect_os_arch() {
    local os=""
    local arch=""
    
    case "$(uname -s)" in
        Linux*)  os="Linux" ;;
        Darwin*) os="macOS" ;;
        *)       echo "Unsupported OS: $(uname -s)"; exit 1 ;;
    esac
    
    case "$(uname -m)" in
        x86_64) arch="amd64" ;;
        aarch64|arm64) arch="arm64" ;;
        arm*)   arch="arm" ;;
        *)      echo "Unsupported architecture: $(uname -m)"; exit 1 ;;
    esac
    
    echo "$os-$arch"
}

OS_ARCH=$(detect_os_arch)
echo "Detected platform: $OS_ARCH"

# Get latest version if not specified
if [[ "$VERSION" == "latest" ]]; then
    echo "Getting latest act version..."
    VERSION=$(curl -s https://api.github.com/repos/nektos/act/releases/latest | grep '"tag_name"' | sed -E 's/.*"tag_name": ?"v?([^"]+).*/\1/')
    if [[ -z "$VERSION" ]]; then
        echo "Failed to get latest version"
        exit 1
    fi
fi

echo "Installing act version: $VERSION"

# Download URL
DOWNLOAD_URL="https://github.com/nektos/act/releases/download/v$VERSION/act_${OS_ARCH}.tar.gz"
TEMP_DIR=$(mktemp -d)
ARCHIVE_PATH="$TEMP_DIR/act.tar.gz"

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

# Find the act binary
ACT_BINARY=$(find . -name "act" -type f | head -n 1)
if [[ -z "$ACT_BINARY" ]]; then
    echo "Error: act binary not found in archive"
    exit 1
fi

# Install to user bin directory
INSTALL_DIR="$HOME/.local/bin"
if [[ ! -d "$INSTALL_DIR" ]]; then
    mkdir -p "$INSTALL_DIR"
fi

chmod +x "$ACT_BINARY"
mv "$ACT_BINARY" "$INSTALL_DIR/act"

# Add to PATH if not already there
if [[ ":$PATH:" != *":$INSTALL_DIR:"* ]]; then
    echo "Adding $INSTALL_DIR to PATH..."
    echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.bashrc"
    echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.zshrc" 2>/dev/null || true
    echo "PATH updated. You may need to restart your shell or run: export PATH=\"\$HOME/.local/bin:\$PATH\""
fi

# Cleanup
rm -rf "$TEMP_DIR"

echo "act installed successfully to: $INSTALL_DIR/act"
echo "Version: $(act --version)"
