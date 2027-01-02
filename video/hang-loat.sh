#!/usr/bin/env bash
# Dựng mọi tập chưa có video, theo thứ tự lịch đăng. Chờ giọng nếu chưa thu xong. Ngắt rồi chạy lại được.
cd "$(dirname "$0")"; mkdir -p out; G=.cache/goi-loat; c="--browser-executable=/opt/pw-browsers/chromium --log=error"
mkdir -p .cache/khong && npx remotion bundle src/index.ts --out-dir $G --public-dir .cache/khong --log=error; mkdir -p $G/public
for so in ${*:-$(grep -oP '^\| [^|]+ \| \K\d+' lich-dang.md)}; do
  [ -s out/tap-$so.mp4 ] && continue
  until node chuan-bi.mjs $so 2>.cache/loi-$so.txt; do grep -q "Chưa thu" .cache/loi-$so.txt || { echo "LỖI tập $so: $(grep Error .cache/loi-$so.txt | head -1)"; continue 2; }; sleep 10; done
  rm -rf $G/public/*; cp public/* $G/public/
  npx remotion still $G Bia out/tap-$so-bia.png $c && npx remotion render $G Tap .cache/tho.mp4 --codec=h264 --crf=20 --x264-preset=veryfast --color-space=bt709 --audio-codec=aac --concurrency=${LUONG:-3} $c \
    && ffmpeg -y -v error -i .cache/tho.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -c:a aac -b:a 192k -movflags +faststart .cache/xong.mp4 && mv .cache/xong.mp4 out/tap-$so.mp4 || { echo "LỖI dựng tập $so"; continue; }
  echo "$(date +%H:%M) xong tập $so $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/tap-$so.mp4) giây"
done
echo HET
