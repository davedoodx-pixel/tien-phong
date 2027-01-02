#!/usr/bin/env bash
# Dựng trọn một tập: bash dung.sh <số tập>. Cần có kich-ban/<số>.json và giọng (giong.py) trước.
set -euo pipefail; cd "$(dirname "$0")"; so=$1; c="--browser-executable=/opt/pw-browsers/chromium --log=error"
node tai-kho.mjs; node chuan-bi.mjs "$so"; mkdir -p out
npx remotion bundle src/index.ts --out-dir ".cache/goi-$so" --log=error
npx remotion still ".cache/goi-$so" Bia "out/tap-$so-bia.png" $c
npx remotion render ".cache/goi-$so" Tap "out/tap-$so-tho.mp4" --codec=h264 --crf=18 --audio-codec=aac --concurrency=4 $c
# Chuẩn âm lượng cả bản và đặt phần đầu tệp lên trước cho dễ tải lên
ffmpeg -y -v error -i "out/tap-$so-tho.mp4" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "out/tap-$so.mp4"
rm "out/tap-$so-tho.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt:format=duration,size -of compact "out/tap-$so.mp4"
