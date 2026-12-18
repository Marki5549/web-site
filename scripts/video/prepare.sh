#!/bin/bash
# 18.12: підготовка промо-відео для сайту (macOS, потрібен Xcode: swiftc).
# Джерело — 4 файли Марка в backup-all-projects/docs/Promo-video (UA/EN × 16:9/9:16).
# Результат у public/video/:
#   promo-{uk,en}-{wide,tall}.mp4       — повний фільм (копія оригіналу; H.264+AAC, moov на початку)
#   promo-{uk,en}-{wide,tall}-loop.mp4  — 8-секундна тиха заставка 720p, ~1,4 МБ (хвиля «Канал відкрито», 42,5–50,5 с)
#   promo-{uk,en}-{wide,tall}.jpg       — постер = перший кадр заставки
#   promo-{uk,en}-thumb.jpg             — титульний кадр (1,5 с) для VideoObject і соцмереж
# Повні фільми (~45 МБ кожен) у git не комітимо (.gitignore) — їх кладе цей скрипт перед збіркою.
set -euo pipefail
SRC="${1:-$HOME/Public/backup-all-projects/docs/Promo-video}"
DIR="$(cd "$(dirname "$0")" && pwd)"
OUT="$DIR/../../public/video"
BIN="$(mktemp -d)"
mkdir -p "$OUT"
swiftc -O -o "$BIN/encloop" "$DIR/encloop.swift" 2>/dev/null
swiftc -O -o "$BIN/frames" "$DIR/frames.swift" 2>/dev/null
for L in uk en; do
  S=$([ "$L" = uk ] && echo UA || echo EN)
  for F in wide tall; do
    R=$([ "$F" = wide ] && echo 16x9 || echo 9x16)
    IN="$SRC/SCVP_Promo_${R}_${S}_v6.mp4"
    cp "$IN" "$OUT/promo-$L-$F.mp4"
    if [ "$F" = wide ]; then "$BIN/encloop" "$IN" "$OUT/promo-$L-$F-loop.mp4" 42.5 8 1280 720 1400000
    else "$BIN/encloop" "$IN" "$OUT/promo-$L-$F-loop.mp4" 42.5 8 720 1280 1400000; fi
    "$BIN/frames" "$OUT/promo-$L-$F-loop.mp4" "$BIN/p-$L-$F" "0.05" 1280
    sips -s format jpeg -s formatOptions 72 "$BIN/p-$L-${F}_000.1.jpg" --out "$OUT/promo-$L-$F.jpg" >/dev/null
  done
  "$BIN/frames" "$SRC/SCVP_Promo_16x9_${S}_v6.mp4" "$BIN/t-$L" "1.5" 1280
  sips -s format jpeg -s formatOptions 78 "$BIN/t-${L}_001.5.jpg" --out "$OUT/promo-$L-thumb.jpg" >/dev/null
done
rm -rf "$BIN"
# Службові файли, які лишає AVAssetWriter при перезаписі; права на читання для nginx.
rm -f "$OUT"/*.sb-*
chmod 644 "$OUT"/promo-*
ls -la "$OUT"
