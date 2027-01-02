#!/usr/bin/env bash
# Ghép khung hình của các tập để xem nhanh: bash ghep.sh <ảnh ra> <tập...> (mỗi tập một hàng, 9 khung)
cd "$(dirname "$0")"; ra=$1; shift; rm -rf .cache/gh; mkdir -p .cache/gh; i=0
for so in "$@"; do i=$((i+1)); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/tap-$so.mp4); ffmpeg -y -v error -ss 1.5 -i out/tap-$so.mp4 -vf "fps=9/($d-2),scale=226:-1,tile=9x1" -frames:v 1 .cache/gh/$(printf %02d $i).png; done
ffmpeg -y -v error -i .cache/gh/%02d.png -vf tile=1x$i -frames:v 1 "$ra"
