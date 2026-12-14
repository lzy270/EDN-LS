#!/bin/bash
# Usage : CSS=css_1p.part ./mkfiche.sh corps.part sortie.pdf "Titre"
# Assemble CSS + corps HTML puis imprime en PDF A4 avec Playwright (Chromium).
D="$(cd "$(dirname "$0")" && pwd)"
sed "s#<title>.*</title>#<title>$3</title>#" "$D/${CSS:-css_pn.part}" > "${1%.part}.html"
cat "$1" >> "${1%.part}.html"
node "$D/mkfiche.js" "${1%.part}.html" "$2" && (command -v pdfinfo >/dev/null && pdfinfo "$2" | grep Pages || true)
