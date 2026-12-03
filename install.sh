#!/bin/sh
# Installs the `bitanon` command from the latest GitHub release.
#
#   curl -fsSL https://raw.githubusercontent.com/bitanon/toolbox/main/install.sh | sh
#
# Environment:
#   BITANON_VERSION      version to install, e.g. 0.1.0 (default: latest)
#   BITANON_INSTALL_DIR  where to put the binary (default: ~/.local/bin)
set -eu

repo="https://github.com/bitanon/toolbox"
dir="${BITANON_INSTALL_DIR:-$HOME/.local/bin}"

fail() {
  echo "bitanon install: $*" >&2
  exit 1
}

command -v curl >/dev/null 2>&1 || fail "curl is required"
command -v tar >/dev/null 2>&1 || fail "tar is required"

case "$(uname -s)" in
  Linux) os=linux ;;
  Darwin) os=macos ;;
  *) fail "unsupported system $(uname -s); on Windows use install.ps1" ;;
esac
case "$(uname -m)" in
  x86_64 | amd64) arch=x64 ;;
  arm64 | aarch64) arch=arm64 ;;
  *) fail "unsupported CPU $(uname -m)" ;;
esac
if [ "$os" = linux ] && [ -f /etc/alpine-release ]; then
  fail "Alpine (musl) is not supported; use: dart pub global activate --source git $repo"
fi

version="${BITANON_VERSION:-}"
if [ -z "$version" ]; then
  # The latest release page redirects to .../tag/vX.Y.Z.
  url=$(curl -fsSLI -o /dev/null -w '%{url_effective}' "$repo/releases/latest") ||
    fail "could not reach GitHub"
  version="${url##*/tag/v}"
  [ "$version" != "$url" ] || fail "no release found"
fi
version="${version#v}"

name="bitanon-$version-$os-$arch"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

echo "Downloading bitanon $version for $os-$arch"
curl -fsSL -o "$tmp/$name.tar.gz" "$repo/releases/download/v$version/$name.tar.gz" ||
  fail "download failed: $repo/releases/download/v$version/$name.tar.gz"
curl -fsSL -o "$tmp/SHA256SUMS" "$repo/releases/download/v$version/SHA256SUMS" ||
  fail "could not download SHA256SUMS"

want=$(grep " $name.tar.gz\$" "$tmp/SHA256SUMS" | cut -d' ' -f1)
if command -v sha256sum >/dev/null 2>&1; then
  got=$(sha256sum "$tmp/$name.tar.gz" | cut -d' ' -f1)
else
  got=$(shasum -a 256 "$tmp/$name.tar.gz" | cut -d' ' -f1)
fi
[ -n "$want" ] && [ "$want" = "$got" ] || fail "checksum mismatch for $name.tar.gz"

tar -xzf "$tmp/$name.tar.gz" -C "$tmp"
mkdir -p "$dir"
mv "$tmp/$name/bitanon" "$dir/bitanon"
chmod +x "$dir/bitanon"
echo "Installed $dir/bitanon"

case ":$PATH:" in
  *":$dir:"*) "$dir/bitanon" --version ;;
  *) echo "Add $dir to your PATH, e.g.: echo 'export PATH=\"$dir:\$PATH\"' >> ~/.profile" ;;
esac
