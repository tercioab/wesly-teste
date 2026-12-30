#!/bin/sh
# Serve esta pasta num servidor local e abre o navegador.
cd "$(dirname "$0")" || exit 1
if command -v python3 >/dev/null 2>&1; then
    exec python3 abrir-site.py
fi
exec python abrir-site.py
