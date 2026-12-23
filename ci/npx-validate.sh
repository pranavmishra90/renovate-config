#!/bin/bash

cd "$(git rev-parse --show-toplevel)" || exit 1

\. "$HOME/.nvm/nvm.sh"

command -v npx || true

echo "npx version:"
npx --version
echo ""

npx --yes --package renovate -- renovate-config-validator --strict