#!/bin/bash

cd "$(git rev-parse --show-toplevel)" || exit 1

npx --yes --package renovate -- renovate-config-validator --strict