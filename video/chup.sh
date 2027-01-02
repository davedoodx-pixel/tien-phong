#!/usr/bin/env bash
# Chụp 6 khung ghép thành một ảnh để kiểm tra: bash chup.sh <ảnh ra> <gói> f1..f6
cd "$(dirname "$0")"; ra=$1 goi=$2; shift 2; d=$(mktemp -d .cache/chupXXXX); i=0
for f in "$@"; do i=$((i+1)); npx remotion still "$goi" Tap "$d/$i.jpg" --frame="$f" --scale=0.5 --image-format=jpeg --browser-executable=/opt/pw-browsers/chromium --log=error & ((i%3==0)) && wait; done; wait
ffmpeg -y -v error -i "$d/%d.jpg" -vf tile=3x2 -frames:v 1 "$ra"; rm -r "$d"
