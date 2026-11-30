#!/bin/sh
# Gabungkan src/ menjadi satu index.html
cd "$(dirname "$0")" && { cat src/shell.html; echo '<script>'; cat src/materi.js src/proyek.js src/app.js; echo '</script>'; } > index.html
