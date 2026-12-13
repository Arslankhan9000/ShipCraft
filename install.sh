#!/usr/bin/env bash
set -euo pipefail

# ShipCraft Universal Installer
# Usage:
#   ./install.sh --global [--dry-run] [--force]
#   ./install.sh --target <codex|claude|gemini|cursor|copilot|windsurf|kimi|deepseek|generic|all> --dest <dir> [--dry-run] [--force]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js (>= 18) is required to run ShipCraft's installer." >&2
  exit 1
fi

exec node "${SCRIPT_DIR}/scripts/install.mjs" "$@"
