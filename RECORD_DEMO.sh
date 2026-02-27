#!/bin/bash
set -e

echo "AgentRevShare Demo Recording"
echo "============================"
echo ""

# Check dependencies
if ! command -v vhs >/dev/null 2>&1; then
  echo "Missing: vhs (brew install vhs)"
  exit 1
fi

# Create output dir
mkdir -p demo/output

# Record with VHS
echo "Recording demo with VHS..."
export VHS_CHROME_PATH="${VHS_CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
vhs demo/demo.tape

echo ""
echo "Done!"
echo "  MP4: demo/output/demo.mp4"
