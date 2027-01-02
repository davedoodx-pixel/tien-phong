"""Thu giọng cho mọi câu trong kich-ban/, mỗi câu chỉ thu một lần và dùng chung cho các tập.
  /opt/giong/bin/python giong.py                 thu hết câu còn thiếu, theo thứ tự lịch đăng
  /opt/giong/bin/python giong.py --phan 0/2      chia việc cho 2 tiến trình chạy song song
  /opt/giong/bin/python giong.py --lai "câu"     thu lại một câu
Câu nào cũng được máy nghe lại; sai số hoặc sai "bác", "biển", "Bắc Ninh", "Tiên Phong" thì thu lại. Kết quả ở .cache/cau/."""
import sys, json, re, subprocess, os, unicodedata, hashlib, glob
import numpy as np
from difflib import SequenceMatcher
os.environ.setdefault("HF_HUB_OFFLINE", "1")  # mẫu đã tải sẵn; máy mới thì chạy với HF_HUB_OFFLINE=0
os.chdir(os.path.dirname(os.path.abspath(__file__)))
GIONG = 'Quốc Tuấn'  # giọng nam miền Bắc của nhân vật Tiên Phong
SO = 'không một hai ba bốn năm sáu bảy tám chín'.split()
ma = lambda c: hashlib.md5(f'{GIONG}|{c}'.encode()).hexdigest()[:16]
def chuan(t):
    t = unicodedata.normalize('NFC', t).lower().replace('mươi lăm', 'lăm').replace('lăm', 'năm').replace('thứ tư', 'thứ bốn').replace('hơn 300', 'hơn ba trăm')
    t = re.sub(r'\bba mươi mốt\b', 'ba một', t).replace('năm mươi mốt', 'năm một'); t = re.sub(r'(\w+) mươi', r'\1 không', t)
    t = re.sub(r'\d', lambda m: f' {SO[int(m[0])]} ', t).replace('nhọt', 'nhót')
    return re.sub(r'[^\w\s]', ' ', t).split()
# Giọng Bắc đọc tr/ch, s/x, d/gi/r như nhau, máy nghe ghi lẫn lộn thì không tính là sai
bac = lambda ds: [re.sub(r'^(d|gi|r)(?=[^h])', 'z', re.sub(r'^s', 'x', re.sub(r'^tr', 'ch', x))) for x in ds]
quan = lambda ds: [x for x in ds if x in SO or x in ('bác', 'tiên', 'phong', 'biển', 'bắc', 'ninh')]
def cau_cua(kb): return [x.strip() for c in kb['canh'] for x in re.findall(r'[^.?!]+[.?!]', ' '.join(y[0] for y in c['cau']))]
def thu_tu():
    lich = [int(x) for x in re.findall(r'^\| [^|]+ \| (\d+) \|', open('lich-dang.md').read(), re.M)] if os.path.exists('lich-dang.md') else []
    co = {int(os.path.basename(f)[:-5]) for f in glob.glob('kich-ban/*.json')}
    return [x for x in lich + sorted(co - set(lich)) if x in co and not os.path.exists(f'out/tap-{x}.mp4')]  # tập đã dựng xong thì bỏ qua
if __name__ == '__main__':
    os.makedirs('.cache/cau', exist_ok=True)
    if sys.argv[1:2] == ['--lai']: can = [sys.argv[2]]
    else:
        can = list(dict.fromkeys(c for t in thu_tu() for c in cau_cua(json.load(open(f'kich-ban/{t}.json')))))
        if sys.argv[1:2] == ['--phan']: a, b = map(int, sys.argv[2].split('/')); can = can[a::b]
        can = [c for c in can if not os.path.exists(f'.cache/cau/{ma(c)}.wav')]
    print(len(can), 'câu cần thu', flush=True)
    from vieneu import Vieneu
    from faster_whisper import WhisperModel
    v = Vieneu(); w = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('OMP_NUM_THREADS', 2)))
    def nghe(f, cham=1):
        b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', f'atempo={cham}', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        return ' '.join(s.text.strip() for s in w.transcribe(np.frombuffer(b, np.float32), language='vi', beam_size=5)[0])
    for c in can:
        g = f'.cache/cau/{ma(c)}'; tot = (-1,)
        for lan in range(14):
            f = f'{g}-{lan}.tam.wav'; v.save(v.infer(c, voice=GIONG, temperature=0.8), f); n = nghe(f)
            d = SequenceMatcher(None, bac(chuan(c)), bac(chuan(n))).ratio(); dung = quan(chuan(c)) == quan(chuan(n))
            if not dung and quan(chuan(c)) != quan(chuan(n)): # máy hay nghe hụt số lặp như "năm, năm năm": phát chậm lại rồi nghe lần nữa
                n2 = nghe(f, .8); d2 = SequenceMatcher(None, bac(chuan(c)), bac(chuan(n2))).ratio()
                if quan(chuan(c)) == quan(chuan(n2)) and d2 > .8: n, d, dung = n2, d2, True
            if not dung: d -= .3
            if d > tot[0]: tot = (d, f, n, dung)
            if d > .985 or (dung and lan >= 2 and tot[0] > .93) or (dung and lan >= 5 and tot[0] > .85): break
        # Cắt lặng hai đầu, nhanh hơn 5% cho gọn, đưa về cùng âm lượng
        cat = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,' * 2
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tot[1], '-af', f'{cat}atempo=1.05,loudnorm=I=-15:TP=-1.5:LRA=7', '-ar', '48000', '-ac', '1', f'{g}.moi.wav'], check=True)
        json.dump({'doc': c, 'nghe': tot[2], 'khop': round(tot[0], 3), 'dung': tot[3], 'lan': lan + 1}, open(f'{g}.json', 'w'), ensure_ascii=False)
        os.replace(f'{g}.moi.wav', f'{g}.wav')
        for x in glob.glob(f'{g}-*.tam.wav'): os.remove(x)
        print(f'{tot[0]:.2f} x{lan + 1} {"" if tot[3] else "SAI "}{c} => {tot[2]}', flush=True)
