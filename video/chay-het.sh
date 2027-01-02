#!/usr/bin/env bash
# Chạy trọn loạt: thu giọng (2 tiến trình) song song với dựng hình, lặp lại tới khi tập nào cũng có video.
cd "$(dirname "$0")"
for vong in 1 2 3; do
  while pgrep -f "giong.py --phan|hang-loat.sh" >/dev/null; do sleep 15; done
  thieu=0; for so in $(grep -oP '^\| [^|]+ \| \K\d+' lich-dang.md); do [ -s out/tap-$so.mp4 ] || thieu=$((thieu+1)); done
  echo "$(date +%H:%M) vòng $vong, còn thiếu $thieu tập"; [ $thieu = 0 ] && break
  # câu thu chưa đúng thì bỏ đi để thu lại
  python3 - <<'P'
import glob, json, os
for f in glob.glob('.cache/cau/*.json'):
    if not json.load(open(f))['dung']: os.remove(f); os.remove(f[:-4] + 'wav')
P
  for i in 0 1; do OMP_NUM_THREADS=2 /opt/giong/bin/python giong.py --phan $i/2 >> .cache/giong$i.log 2>&1 & done
  sleep 20; LUONG=3 bash hang-loat.sh >> .cache/loat.log 2>&1 &
  sleep 5
done
echo XONG-LOAT
