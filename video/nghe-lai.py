"""Nghe lại bản video cuối bằng máy: /opt/giong/bin/python nghe-lai.py <số tập>"""
import sys, os, subprocess
import numpy as np
os.environ.setdefault("HF_HUB_OFFLINE", "1"); os.chdir(os.path.dirname(os.path.abspath(__file__)))
from faster_whisper import WhisperModel
b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'out/tap-{sys.argv[1]}.mp4', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
for s in WhisperModel('small', device='cpu', compute_type='int8').transcribe(np.frombuffer(b, np.float32), language='vi', beam_size=5)[0]:
    print(f'{s.start:5.1f} {s.text}')
