#!/bin/bash
# usage: tools/side-panel/panel.sh <theme id> <page path> <output html> "<title>"
# Then send the output file with SendUserFile, display "render": it opens in the side panel.
set -e; here="$(cd "$(dirname "$0")" && pwd)"; tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
node "$here/capture.js" "$1" "$2" "$tmp"; python3 -I "$here/build.py" "$tmp" "$3" "$4"
