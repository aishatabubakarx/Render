#!/usr/bin/env bash
set -euo pipefail
retry() {
  for delay in 2 10 30; do
    if "$@"; then return 0; fi
    sleep "$delay"
  done
  return 1
}
if ! command -v ffmpeg >/dev/null || ! command -v ffprobe >/dev/null; then
  retry sudo apt-get update -qq
  retry sudo apt-get install -y ffmpeg fonts-liberation
fi
python -m pip install --disable-pip-version-check --retries 4 -r requirements.txt
# Ubuntu 24.04 on GitHub includes Chrome and its runtime dependencies.
# Prefer a matching bundled browser for each job, with the runner browser as fallback.
if ! python -m playwright install --only-shell chromium; then
  chrome=$(command -v google-chrome || command -v google-chrome-stable || true)
  if [[ -z "$chrome" ]]; then
    retry python -m playwright install --with-deps chromium
  else
    echo "CHROME=$chrome" >> "$GITHUB_ENV"
    "$chrome" --version
  fi
fi
