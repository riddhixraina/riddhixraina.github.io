#!/bin/sh
# Prints resume/resume.html to the PDF the site links to. Needs Google Chrome (set CHROME to use another path).
set -e
cd "$(dirname "$0")/.."
"${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}" --headless --disable-gpu --no-pdf-header-footer --allow-file-access-from-files --virtual-time-budget=4000 \
  --print-to-pdf="$PWD/public/Riddhi_Raina_Prasad_Resume.pdf" "file://$PWD/resume/resume.html"
# The address of the old résumé is linked from elsewhere, so it serves the current one too.
cp public/Riddhi_Raina_Prasad_Resume.pdf public/Riddhi_Raina_Prasad_Full_Stack_SDE_Resume.pdf
