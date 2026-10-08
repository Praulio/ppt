#!/usr/bin/env bash
# Uso: ./preview.sh  → sube el sitio con la 04 a la rama «presentar» (https://presentar.deusvult.pages.dev). Producción no cambia.
# Preview con la 04 (rama «presentar»); producción no se toca.
set -euo pipefail
cd "/Users/rogelioguzman/Documents/Code House/Activos/ppt"
source ~/.zshenv 2>/dev/null || true
: "${CLOUDFLARE_API_TOKEN:?falta CLOUDFLARE_API_TOKEN}"; export CLOUDFLARE_API_TOKEN
export CLOUDFLARE_ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-$(curl -s -m 20 -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" https://api.cloudflare.com/client/v4/accounts | python3 -c 'import sys,json;print(json.load(sys.stdin)["result"][0]["id"])')}"
OUT="$(mktemp -d)"
EXC=(--exclude _gen --exclude _review --exclude '*.md' --exclude '*.py' --exclude __pycache__ --exclude .DS_Store --exclude _insumos)
rsync -a "${EXC[@]}" 00 01 03 04 music "$OUT"/
mkdir -p "$OUT/02" "$OUT/assets"
rsync -a "${EXC[@]}" 02/motion-b2 "$OUT/02/"
cp index.html favicon.ico favicon-*.png apple-touch-icon.png "$OUT"/
cp assets/cover0{1,2,3}.webp assets/dvl-bg.webp assets/dvl-christ.webp assets/dvl-star*.webp assets/puerta-izq.webp assets/puerta-der.webp assets/puertas-marco.webp assets/mosaico-*.webp assets/nave-serena.webp "$OUT/assets/"
printf '/music/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/*/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n' > "$OUT/_headers"
echo "insumos en carpeta: $(find "$OUT" -path '*_insumos*' | wc -l)"
npx --yes wrangler pages deploy "$OUT" --project-name deusvult --branch presentar --commit-dirty=true
rm -rf "${OUT:?}"
