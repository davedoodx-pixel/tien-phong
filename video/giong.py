"""Thu giọng cho một tập: /opt/giong/bin/python giong.py <số tập> [cảnh...]
Mỗi cảnh thu một câu, cho máy nghe lại, thu lại tối đa 10 lần rồi giữ bản khớp nhất.
Kết quả ở .cache/<tập>/: NN.wav và giong.json (độ khớp, câu máy nghe được)."""
import sys, json, re, subprocess, os, unicodedata
import numpy as np
from difflib import SequenceMatcher
os.environ.setdefault("HF_HUB_OFFLINE", "1")  # mẫu đã tải sẵn; máy mới thì chạy với HF_HUB_OFFLINE=0
os.chdir(os.path.dirname(os.path.abspath(__file__)))
tap = sys.argv[1]; chon = [int(x) for x in sys.argv[2:]]
kb = json.load(open(f'kich-ban/{tap}.json')); ra = f'.cache/{tap}'; os.makedirs(ra, exist_ok=True)
GIONG = 'Quốc Tuấn'  # giọng nam miền Bắc của nhân vật Tiên Phong
SO = 'không một hai ba bốn năm sáu bảy tám chín'.split()
def chuan(t):
    t = unicodedata.normalize('NFC', t).lower().replace('lăm', 'năm').replace('thứ tư', 'thứ bốn')
    t = t.replace('hơn 300', 'hơn ba trăm')
    t = re.sub(r'\d', lambda m: f' {SO[int(m[0])]} ', t)
    return re.sub(r'[^\w\s]', ' ', t).split()
from vieneu import Vieneu
from faster_whisper import WhisperModel
v = Vieneu(); w = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
def nghe(f):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return ' '.join(s.text for s in w.transcribe(np.frombuffer(b, np.float32), language='vi', beam_size=5)[0])
def thu(doc, goc):
    """Thu một câu, giữ bản khớp nhất trong tối đa 10 lần. Trả về (độ khớp, tệp, câu máy nghe được)."""
    tot = (-1,)
    for lan in range(10):
        f = f'{goc}-{lan}.wav'; v.save(v.infer(doc, voice=GIONG, temperature=0.8), f)
        n = nghe(f); d = SequenceMatcher(None, chuan(doc), chuan(n)).ratio()
        # Sai số hoặc đọc nhầm chữ "bác", "Tiên Phong" thì trừ điểm nặng
        a, b = [[x for x in chuan(t) if x in SO or x in ('bác', 'tiên', 'phong')] for t in (doc, n)]
        if a != b: d -= .2
        if d > tot[0]: tot = (d, f, n)
        if d > .985: break
    return tot
for i, c in enumerate(kb['canh']):
    if chon and i not in chon: continue
    # Thu riêng từng câu rồi ghép, vì câu dài dễ bị lạc thanh điệu ở cuối
    cau = re.findall(r'[^.?!]+[.?!]?', ' '.join(x[0] for x in c['cau'])); cau = [x.strip() for x in cau if x.strip()]
    kq = [thu(x, f'{ra}/{i:02d}-{j}') for j, x in enumerate(cau)]
    vao = sum((['-i', k[1]] for k in kq), [])
    cat = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,' * 2
    loc = ''.join(f'[{j}:a]{cat}loudnorm=I=-16:TP=-1.5,aresample=48000,apad=pad_dur={0.22 if j < len(kq) - 1 else 0}[a{j}];' for j in range(len(kq)))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *vao, '-filter_complex', loc + ''.join(f'[a{j}]' for j in range(len(kq))) + f'concat=n={len(kq)}:v=0:a=1', f'{ra}/{i:02d}.wav'], check=True)
    for j in range(len(kq)):
        for lan in range(10):
            if os.path.exists(f'{ra}/{i:02d}-{j}-{lan}.wav'): os.remove(f'{ra}/{i:02d}-{j}-{lan}.wav')
    json.dump([{'khop': round(k[0], 3), 'doc': x, 'nghe': k[2]} for k, x in zip(kq, cau)], open(f'{ra}/{i:02d}.json', 'w'), ensure_ascii=False)
    for k in kq: print(f'{i:02d} {k[0]:.3f} {k[2]}', flush=True)
