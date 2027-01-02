import {FC} from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';

// Nhân vật hoạt hình "Tiên Phong", người dẫn chuyện của loạt video. Vẽ hoàn toàn bằng SVG, không dựa trên người thật.
// mieng: độ to của giọng theo từng khung; tay = 'chi' (giơ tay giới thiệu) hoặc 'nghi' (chắp tay).
const DA = '#f3c9a5', DA_TOI = '#dfa67f', TOC = '#1d1512', AO = '#1c1815', VANG = '#d9b070', VANG_S = '#f1d5a6';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const NhanVat: FC<{rong: number; mieng: number[]; tay: 'chi' | 'nghi'; goc: number}> = ({rong, mieng, tay, goc}) => {
  const f = useCurrentFrame(), t = goc + f; // goc: khung bắt đầu của cảnh, để nhịp thở và chớp mắt không giật khi đổi cảnh
  const m = ((mieng[f - 1] ?? 0) + 2 * (mieng[f] ?? 0) + (mieng[f + 1] ?? 0)) / 4;
  const mo = m < 0.08 ? 0 : 0.25 + 0.75 * m;
  const nhip = t % 97, mat = interpolate(nhip, [0, 2, 4, 6], [1, 0.08, 0.08, 1], clamp);
  const tho = Math.sin(t / 17) * 2.2, dau = Math.sin(t / 23) * 2 + m * 1.4;
  const len = tay === 'chi' ? interpolate(f, [2, 16], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.4, 0.64, 1)}) : 0;
  const vay = Math.sin(t / 9) * 4 * len;
  const canhTay = 8 - len * 20, cang = 78 + len * -262 + vay; // góc cánh tay, cẳng tay
  return (
    <svg width={rong} viewBox="0 0 440 640" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <linearGradient id="nv-ao" x1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f2822" /><stop offset=".55" stopColor={AO} /><stop offset="1" stopColor="#0f0d0b" /></linearGradient>
        <linearGradient id="nv-vang" x1="0" x2="1"><stop offset="0" stopColor="#c1935a" /><stop offset=".45" stopColor="#f0d2a0" /><stop offset="1" stopColor="#c99b60" /></linearGradient>
        <radialGradient id="nv-nen"><stop offset="0" stopColor="#cfa468" stopOpacity=".5" /><stop offset="1" stopColor="#cfa468" stopOpacity="0" /></radialGradient>
        <linearGradient id="nv-toc" x1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a352a" /><stop offset=".5" stopColor={TOC} /></linearGradient>
      </defs>
      <ellipse cx="200" cy="230" rx="260" ry="270" fill="url(#nv-nen)" />
      <g transform={`translate(0 ${tho})`}>
        {/* Tóc sau */}
        <g transform={`rotate(${dau * 0.6} 200 260)`}>
          <path d="M200 48c-76 0-112 56-110 126 2 62-6 108-20 150 36 26 92 30 130 30s94-4 130-30c-14-42-22-88-20-150 2-70-34-126-110-126z" fill="url(#nv-toc)" />
        </g>
        {/* Cổ, thân áo dài */}
        <path d="M172 250h56v70h-56z" fill={DA_TOI} />
        <path d="M200 312c-22 0-38-6-50-2-50 14-92 30-102 84-12 64-14 150-16 246h336c-2-96-4-182-16-246-10-54-52-70-102-84-12-4-28 2-50 2z" fill="url(#nv-ao)" stroke={VANG} strokeWidth="3" />
        <path d="M164 284c10 10 62 10 72 0l6 34c-20 16-64 16-84 0z" fill={AO} stroke="url(#nv-vang)" strokeWidth="5" strokeLinejoin="round" />
        <path d="M200 328c40 20 74 36 92 92" fill="none" stroke="url(#nv-vang)" strokeWidth="5" strokeLinecap="round" />
        {[[216, 338], [246, 356], [272, 384]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={VANG_S} />)}
        {/* Hoa văn vàng và huy hiệu TP */}
        <g fill="none" stroke={VANG} strokeWidth="2.5" opacity=".65"><path d="M84 600c30-50 20-90 60-110 30-14 50 12 34 30-12 12-30 2-24-12" /><path d="M130 620c20-40 60-40 80-70" /><path d="M300 610c-20-40-50-40-60-80" /></g>
        <g transform="translate(104 388)"><rect width="62" height="34" rx="7" fill="url(#nv-vang)" /><text x="31" y="25" textAnchor="middle" fontFamily="Montserrat" fontWeight="800" fontSize="23" fill="#1d1408">TP</text></g>
        {/* Tay trái để xuôi trước thân */}
        <path d="M70 410c-20 60-18 110 6 148" fill="none" stroke={VANG} strokeWidth="57" strokeLinecap="round" /><path d="M70 410c-20 60-18 110 6 148" fill="none" stroke="#211c18" strokeWidth="51" strokeLinecap="round" />
        {/* Đầu */}
        <g transform={`rotate(${dau} 200 270)`}>
          <ellipse cx="126" cy="186" rx="13" ry="20" fill={DA_TOI} /><ellipse cx="274" cy="186" rx="13" ry="20" fill={DA_TOI} />
          <path d="M200 84c-52 0-76 36-76 88 0 62 38 112 76 112s76-50 76-112c0-52-24-88-76-88z" fill={DA} />
          <circle cx="126" cy="212" r="6" fill={VANG_S} /><circle cx="274" cy="212" r="6" fill={VANG_S} />
          <ellipse cx="150" cy="218" rx="17" ry="10" fill="#ee9a86" opacity=".42" /><ellipse cx="250" cy="218" rx="17" ry="10" fill="#ee9a86" opacity=".42" />
          {[166, 234].map((x, i) => (
            <g key={x} transform={`translate(${x} 184) scale(1 ${mat})`}>
              <ellipse rx="17" ry="14" fill="#fff" /><circle cx={tay === 'chi' ? 3 : 0} cy={tay === 'chi' ? -3 : 0} r="11" fill="#3a2317" /><circle cx={tay === 'chi' ? 7 : 4} cy="-7" r="4" fill="#fff" />
              <path d={i ? 'M-18 -3C-10 -18 10 -18 22 -8' : 'M18 -3C10 -18 -10 -18 -22 -8'} fill="none" stroke={TOC} strokeWidth="5.500" strokeLinecap="round" />
            </g>
          ))}
          <g fill="none" stroke="#3b281e" strokeWidth="5" strokeLinecap="round" transform={`translate(0 ${-m * 3})`}><path d="M146 156c10-8 24-9 36-3" /><path d="M254 156c-10-8-24-9-36-3" /></g>
          <path d="M199 200c-3 10-5 15 3 17" fill="none" stroke="#c98a66" strokeWidth="3.500" strokeLinecap="round" />
          {mo === 0
            ? <path d="M178 240c12 13 32 13 44 0" fill="none" stroke="#b8453f" strokeWidth="5.500" strokeLinecap="round" />
            : <g><path d={`M${180 - mo * 1} 238c12 -5 28 -5 ${40 + mo * 2} 0c-3 ${10 + mo * 20} -${37 + mo * 2} ${10 + mo * 20} -${40 + mo * 2} 0z`} fill="#7c2420" stroke="#b8453f" strokeWidth="4" strokeLinejoin="round" /><path d="M186 239c9-3 19-3 28 0l-2 4.500h-24z" fill="#fff" /></g>}
          {/* Tóc mái lệch, kẹp vàng */}
          <path d="M216 70c-62-12-112 30-104 124 12-10 18-30 22-48 34-6 66-24 84-56 12 30 34 48 50 54 4 20 8 38 20 50 8-76-16-114-72-124z" fill="url(#nv-toc)" />
          <path d="M252 102l24 20" stroke="url(#nv-vang)" strokeWidth="9" strokeLinecap="round" />
        </g>
        {/* Tay phải giới thiệu biển */}
        <g transform={`translate(330 400) rotate(${canhTay})`}>
          <path d="M0 0v104" stroke={VANG} strokeWidth="57" strokeLinecap="round" /><path d="M0 0v104" stroke="#211c18" strokeWidth="51" strokeLinecap="round" />
          <g transform={`translate(0 104) rotate(${cang})`}>
            {/* Bàn tay mở */}
            <g transform="translate(0 122)">
              <path d="M-15 -8h30l4 34c0 16-38 16-38 0z" fill={DA} />
              {[[-13, 46, 5], [-4, 54, 2], [6, 52, -3], [15, 43, -9]].map(([x, y, r]) => <path key={x} d={`M${x} 22L${x - r} ${y}`} stroke={DA} strokeWidth="9.500" strokeLinecap="round" />)}
              <path d="M-14 6L-30 24" stroke={DA} strokeWidth="11" strokeLinecap="round" />
            </g>
            <path d="M0 0v100" stroke={VANG} strokeWidth="49" strokeLinecap="round" /><path d="M0 0v100" stroke="#211c18" strokeWidth="43" strokeLinecap="round" />
            <path d="M-22 108h44" stroke="url(#nv-vang)" strokeWidth="11" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
};
