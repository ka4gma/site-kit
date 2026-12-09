#!/usr/bin/env bash
# Instala o Site Kit no macOS/Linux: clona (ou atualiza) e liga as skills ao Claude Code.
# Uso: curl -fsSL https://raw.githubusercontent.com/ka4gma/site-kit/main/install.sh | bash
set -euo pipefail
DEST="$HOME/site-kit"; SKILLS="$HOME/.claude/skills"
if [ -d "$DEST/.git" ]; then git -C "$DEST" pull --ff-only; else git clone https://github.com/ka4gma/site-kit "$DEST"; fi
mkdir -p "$SKILLS"
ln -sfn "$DEST/skill/site-kit" "$SKILLS/site-kit"
[ -d "$SKILLS/niche-reference-hunt" ] || git clone https://github.com/ka4gma/niche-reference-hunt "$SKILLS/niche-reference-hunt"
(cd "$DEST" && npm install)
echo "Pronto. Reinicie o Claude Code. Mostruário: cd $DEST && npm run dev"
