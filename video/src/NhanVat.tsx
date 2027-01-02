import {FC} from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';

// Nhân vật hoạt hình "Tiên Phong", người dẫn chuyện của loạt video: nam, áo vest đen ve vàng đồng.
// Vẽ hoàn toàn bằng SVG, không dựa trên người thật.
// mieng: độ to của giọng theo từng khung; tay = 'chi' (giơ tay giới thiệu) hoặc 'nghi' (tay đặt trước bụng).
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const VIEN = '#c49a5e'; // viền sáng tách áo đen khỏi nền đen

// Bàn tay mở, gốc ở cổ tay, ngón hướng xuống (+y)
const BanTay: FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M-16 -6C-19 12-22 26-20 40C-12 52 14 52 22 40C22 24 18 10 16 -6z" fill="url(#nv-tay)" />
    {[[-15, 38, -20, 74, 11], [-5, 42, -7, 84, 11.5], [6, 42, 7, 81, 11.5], [17, 38, 21, 70, 10.5]].map(([x1, y1, x2, y2, w]) => (
      <g key={x1}><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#b97850" strokeWidth={w + 1.6} /><path d={`M${x1} ${y1 - 3}L${x2} ${y2}`} stroke="#eebd96" strokeWidth={w - 0.6} /><path d={`M${x2 - 2} ${y2 + 1}h4`} stroke="#fbe3d0" strokeWidth="4.500" /></g>
    ))}
    <path d="M-16 10C-28 20-34 30-37 44" fill="none" stroke="#b97850" strokeWidth="14.500" /><path d="M-15 10C-27 20-33 30-36 44" fill="none" stroke="#eebd96" strokeWidth="12.500" />
    <path d="M-10 18C-2 26 6 28 15 24M-12 32C-4 36 6 37 16 33" fill="none" stroke="#c98a60" strokeWidth="1.800" opacity=".75" />
  </g>
);

export const NhanVat: FC<{rong: number; mieng: number[]; tay: 'chi' | 'nghi'; goc: number}> = ({rong, mieng, tay, goc}) => {
  const f = useCurrentFrame(), t = goc + f; // goc: khung bắt đầu của cảnh, để nhịp thở và chớp mắt không giật khi đổi cảnh
  const m = ((mieng[f - 1] ?? 0) + 2 * (mieng[f] ?? 0) + (mieng[f + 1] ?? 0)) / 4;
  const mo = m < 0.08 ? 0 : 0.22 + 0.78 * m;
  const mi = interpolate(t % 103, [0, 2, 4, 7], [0, 1, 1, 0], clamp); // 1 = nhắm
  const tho = Math.sin(t / 17) * 2, dau = Math.sin(t / 26) * 1.6 + Math.sin(t / 11) * m * 1.6, gat = m * 2.5;
  const len = tay === 'chi' ? interpolate(f, [2, 18], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.35, 0.64, 1)}) : 0;
  const canhTay = 6 - len * 24, cang = 82 - len * 252 + Math.sin(t / 10) * 4 * len;
  const nhin = tay === 'chi' ? [2.5, -2] : [0, 0];
  return (
    <svg width={rong} viewBox="0 0 460 660" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <radialGradient id="nv-nen"><stop offset="0" stopColor="#cfa468" stopOpacity=".55" /><stop offset="1" stopColor="#cfa468" stopOpacity="0" /></radialGradient>
        <linearGradient id="nv-da" x1="0" x2="1" y1=".1" y2=".5"><stop offset="0" stopColor="#fbd9bb" /><stop offset=".55" stopColor="#f0c09a" /><stop offset="1" stopColor="#d3956b" /></linearGradient>
        <linearGradient id="nv-tay" x1="0" x2="1"><stop offset="0" stopColor="#f7cfae" /><stop offset="1" stopColor="#dfa57c" /></linearGradient>
        <linearGradient id="nv-co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b0704a" /><stop offset=".55" stopColor="#dca078" /><stop offset="1" stopColor="#e6ae87" /></linearGradient>
        <linearGradient id="nv-toc" x1=".1" x2=".8" y1="0" y2="1"><stop offset="0" stopColor="#5a4334" /><stop offset=".4" stopColor="#2a1e18" /><stop offset="1" stopColor="#120c09" /></linearGradient>
        <linearGradient id="nv-ao" x1="0" x2="1" y2=".7"><stop offset="0" stopColor="#47403a" /><stop offset=".35" stopColor="#2a2522" /><stop offset="1" stopColor="#131110" /></linearGradient>
        <linearGradient id="nv-tayao" x1="0" x2="1"><stop offset="0" stopColor="#4a423b" /><stop offset=".45" stopColor="#2c2723" /><stop offset="1" stopColor="#171412" /></linearGradient>
        <linearGradient id="nv-ve" x1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b342e" /><stop offset="1" stopColor="#0f0d0c" /></linearGradient>
        <linearGradient id="nv-somi" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#ece7e0" /><stop offset="1" stopColor="#cbc3b8" /></linearGradient>
        <linearGradient id="nv-vang" x1="0" x2="1" y2=".4"><stop offset="0" stopColor="#a9773c" /><stop offset=".45" stopColor="#f3d9a9" /><stop offset="1" stopColor="#b98648" /></linearGradient>
        <linearGradient id="nv-cavat" x1="0" x2="1"><stop offset="0" stopColor="#c8975a" /><stop offset=".4" stopColor="#efcf9a" /><stop offset="1" stopColor="#94652f" /></linearGradient>
        <radialGradient id="nv-mat"><stop offset="0" stopColor="#7a4b2c" /><stop offset=".7" stopColor="#41261a" /><stop offset="1" stopColor="#1e110b" /></radialGradient>
        <radialGradient id="nv-ma"><stop offset="0" stopColor="#e8836a" stopOpacity=".38" /><stop offset="1" stopColor="#e8836a" stopOpacity="0" /></radialGradient>
        <pattern id="nv-soc" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="5" height="16" fill="#7a5226" opacity=".5" /></pattern>
        <clipPath id="nv-matT"><path d="M-20 2C-13 -12 8 -14 20 -1C12 11 -11 12 -20 2z" /></clipPath>
        <clipPath id="nv-matP"><path d="M20 2C13 -12 -8 -14 -20 -1C-12 11 11 12 20 2z" /></clipPath>
      </defs>
      <ellipse cx="210" cy="240" rx="270" ry="280" fill="url(#nv-nen)" />
      <g transform={`translate(0 ${tho})`}>
        {/* Thân áo vest: vai rộng */}
        <path d="M168 304C126 322 82 330 60 352C38 376 32 430 30 500L28 664H396L392 500C390 430 382 376 360 352C338 330 294 322 252 304z" fill="url(#nv-ao)" stroke={VIEN} strokeWidth="2.500" />
        {/* Sơ mi, cổ */}
        <path d="M160 306L210 520L262 306L238 292H182z" fill="url(#nv-somi)" />
        <path d="M178 240C180 276 176 296 168 310C184 336 236 336 252 310C244 296 240 276 242 240z" fill="url(#nv-co)" />
        <path d="M200 318C204 322 216 322 220 318" fill="none" stroke="#b67a55" strokeWidth="2" opacity=".6" />
        {/* Cà vạt vàng đồng */}
        <path d="M194 336L226 336L220 364L240 500L210 540L182 500L200 364z" fill="url(#nv-cavat)" /><path d="M200 364L220 364L240 500L210 540L182 500z" fill="url(#nv-soc)" />
        <path d="M192 334C200 340 220 340 228 334L221 364C214 368 206 368 199 364z" fill="url(#nv-vang)" stroke="#8a5d2b" strokeWidth="1.500" /><path d="M207 342L204 362" stroke="#8a5d2b" strokeWidth="2" opacity=".6" />
        {/* Cổ áo sơ mi */}
        <path d="M170 296C160 302 158 308 158 314L190 358L210 334C192 328 178 314 170 296z" fill="#fff" stroke="#cfc6ba" strokeWidth="1.500" />
        <path d="M250 296C260 302 262 308 262 314L230 358L210 334C228 328 242 314 250 296z" fill="#efe9e1" stroke="#c5bbad" strokeWidth="1.500" />
        {/* Ve áo */}
        <path d="M158 308C138 318 124 324 116 332L104 400L132 404L122 424L206 566L210 540L182 462C170 410 160 350 158 308z" fill="url(#nv-ve)" stroke={VIEN} strokeWidth="2" strokeLinejoin="round" />
        <path d="M262 308C282 318 296 324 304 332L316 400L288 404L298 424L214 566L210 540L238 462C250 410 260 350 262 308z" fill="url(#nv-ve)" stroke={VIEN} strokeWidth="2" strokeLinejoin="round" />
        <path d="M209 560C207 596 207 630 206 664" fill="none" stroke="#000" strokeWidth="3" opacity=".6" /><path d="M212 560C210 596 210 630 209 664" fill="none" stroke={VIEN} strokeWidth="1.500" opacity=".7" />
        <circle cx="222" cy="592" r="8.500" fill="url(#nv-vang)" stroke="#7b5426" strokeWidth="1.500" /><circle cx="219.500" cy="589.500" r="2.500" fill="#fff" opacity=".7" />
        {/* Nếp vải */}
        <g fill="none" stroke="#000" strokeWidth="4" opacity=".3" strokeLinecap="round"><path d="M92 470C104 520 106 570 100 640" /><path d="M330 470C320 520 318 570 322 640" /><path d="M150 560C168 580 184 588 200 590" /></g>
        <g fill="none" stroke="#fff" strokeWidth="3" opacity=".09" strokeLinecap="round"><path d="M70 360C90 342 120 336 140 330" /><path d="M118 500C124 540 124 590 118 650" /></g>
        {/* Khăn túi ngực, huy hiệu TP */}
        <path d="M288 448L340 440L342 449L289 457z" fill="#171412" stroke={VIEN} strokeWidth="1.500" /><path d="M294 448L302 424L314 440L326 420L334 441z" fill="url(#nv-vang)" stroke="#8a5d2b" strokeWidth="1.200" strokeLinejoin="round" />
        <g transform="translate(104 432)"><rect width="58" height="31" rx="6" fill="url(#nv-vang)" stroke="#7b5426" strokeWidth="1.500" /><rect x="3" y="3" width="52" height="25" rx="4" fill="none" stroke="#7b5426" strokeWidth="1" opacity=".6" /><text x="29" y="23" textAnchor="middle" fontFamily="Montserrat" fontWeight="800" fontSize="20" fill="#1d1408">TP</text></g>
        {/* Tay bên trái hình: buông xuôi */}
        <path d="M60 352C34 370 22 420 14 490C8 548 10 600 14 664H84C80 600 84 548 92 500C98 456 100 410 92 376z" fill="url(#nv-tayao)" stroke={VIEN} strokeWidth="2.500" strokeLinejoin="round" />
        <g fill="none" stroke="#000" strokeWidth="3.500" opacity=".35" strokeLinecap="round"><path d="M26 520C44 530 62 528 78 518" /><path d="M22 546C42 552 58 552 76 544" /></g>

        {/* Đầu */}
        <g transform={`translate(0 ${gat}) rotate(${dau} 210 280)`}>
          <path d="M210 62C148 58 124 100 128 168C130 190 134 200 140 206H280C286 200 290 190 292 168C296 100 272 58 210 62z" fill="url(#nv-toc)" />
          {/* Tai */}
          <g stroke="#b97850" strokeWidth="2"><path d="M137 172C122 166 118 182 122 198C125 212 134 220 142 216z" fill="#f0c09a" /><path d="M283 172C298 166 302 182 298 198C295 212 286 220 278 216z" fill="#d99c73" /></g>
          <path d="M130 182C127 190 130 202 137 206M290 182C293 190 290 202 283 206" fill="none" stroke="#b06f49" strokeWidth="2.500" strokeLinecap="round" />
          {/* Mặt: hàm vuông */}
          <path d="M138 150C136 190 140 222 152 244C164 264 188 282 210 282C232 282 256 264 268 244C280 222 284 190 282 150C280 110 250 96 210 96C170 96 140 110 138 150z" fill="url(#nv-da)" />
          <path d="M282 160C284 196 279 224 268 244C256 264 232 282 210 282C244 268 262 236 266 196z" fill="#b87148" opacity=".3" />
          <path d="M152 244C164 264 188 282 210 282C232 282 256 264 268 244C252 262 234 270 210 270C186 270 168 262 152 244z" fill="#a8694a" opacity=".22" />
          <path d="M142 130C170 150 250 150 280 128L282 160C250 142 170 142 138 160z" fill="#a8623c" opacity=".2" />
          <ellipse cx="164" cy="220" rx="22" ry="14" fill="url(#nv-ma)" /><ellipse cx="256" cy="220" rx="22" ry="14" fill="url(#nv-ma)" />
          {/* Mắt */}
          {[175, 245].map((x, i) => (
            <g key={x} transform={`translate(${x} 186)`}>
              <path d={i ? 'M24 -4C12 -19 -10 -19 -21 -5' : 'M-24 -4C-12 -19 10 -19 21 -5'} fill="none" stroke="#b57448" strokeWidth="2" opacity=".6" />
              <g clipPath={`url(#nv-mat${i ? 'P' : 'T'})`}>
                <rect x="-24" y="-16" width="48" height="32" fill="#fdfaf6" /><rect x="-24" y="-16" width="48" height="10" fill="#8a6a58" opacity=".28" />
                <g transform={`translate(${nhin[0]} ${nhin[1]})`}><circle r="10.500" fill="url(#nv-mat)" /><circle r="4.800" fill="#0c0705" /><circle cx="3.800" cy="-4" r="3.200" fill="#fff" /><circle cx="-3.500" cy="4" r="1.600" fill="#fff" opacity=".7" /></g>
                <rect x="-24" y={-46 + mi * 30} width="48" height="32" fill="#e3ab83" />
              </g>
              <path d={i
                ? `M-20 ${-1 + mi * 3}C-8 ${-14 + mi * 22} 13 ${-12 + mi * 20} 22 ${1 + mi * 2}`
                : `M20 ${-1 + mi * 3}C8 ${-14 + mi * 22} -13 ${-12 + mi * 20} -22 ${1 + mi * 2}`} fill="none" stroke="#1c110c" strokeWidth="4.500" strokeLinecap="round" />
              <path d={i ? 'M-10 10C2 13 12 9 18 4' : 'M10 10C-2 13 -12 9 -18 4'} fill="none" stroke="#a5653f" strokeWidth="1.800" strokeLinecap="round" opacity=".7" />
            </g>
          ))}
          {/* Lông mày nam, dày */}
          <g fill="#22160f" transform={`translate(0 ${-m * 3.5 - len * 2})`}><path d="M148 166C156 153 176 149 198 158L197 165C178 159 162 161 148 166z" /><path d="M272 166C264 153 244 149 222 158L223 165C242 159 258 161 272 166z" /></g>
          {/* Mũi */}
          <path d="M214 174C218 194 224 208 226 217C222 226 214 227 208 226z" fill="#b87148" opacity=".28" />
          <path d="M197 219C195 226 202 228 206 226C209 229 214 229 217 226C221 228 227 225 224 218" fill="none" stroke="#a9673f" strokeWidth="2.800" strokeLinecap="round" /><path d="M207 178C206 192 205 204 205 212" stroke="#fff" strokeWidth="4" opacity=".28" strokeLinecap="round" />
          {/* Miệng theo giọng */}
          {mo === 0
            ? <g fill="none" strokeLinecap="round"><path d="M185 244C198 253 222 253 236 243" stroke="#9c4a38" strokeWidth="4" /><path d="M197 257C205 260 215 260 223 257" stroke="#b06f49" strokeWidth="2.500" opacity=".6" /><path d="M181 241C182 244 184 246 187 246M240 240C239 243 237 245 234 246" stroke="#9c4a38" strokeWidth="2.500" /></g>
            : <g>
                <path d={`M${186 - mo} 241C198 237 222 237 ${235 + mo} 241C${232} ${250 + mo * 15} ${222} ${253 + mo * 17} 210 ${253 + mo * 17}C198 ${253 + mo * 17} 189 ${250 + mo * 15} ${186 - mo} 241z`} fill="#5e1a16" stroke="#b1604c" strokeWidth="3.500" strokeLinejoin="round" />
                <path d={`M191 242C202 239.500 219 239.500 230 242L227 ${246 + mo * 2.5}C216 ${248 + mo * 3} 204 ${248 + mo * 3} 194 ${246 + mo * 2.5}z`} fill="#fff" />
                {mo > 0.45 && <path d={`M199 ${249 + mo * 15}C205 ${244 + mo * 13} 216 ${244 + mo * 13} 222 ${249 + mo * 15}C216 ${252 + mo * 16} 205 ${252 + mo * 16} 199 ${249 + mo * 15}z`} fill="#d4685c" />}
              </g>}
          {/* Tóc ngắn vuốt lệch: khối chính, mai và lọn sáng */}
          <path d="M134 176C124 128 130 90 158 72C172 52 214 42 246 54C282 60 302 96 286 176C282 168 281 156 279 142C276 128 268 118 258 112C232 122 196 118 172 104C158 116 146 128 142 146C140 158 138 168 134 176z" fill="url(#nv-toc)" />
          <path d="M172 104C178 78 206 62 246 66C224 74 206 86 200 112z" fill="#3a2b22" />
          <g fill="none" stroke="#8a6a52" strokeLinecap="round" opacity=".6"><path d="M178 98C188 78 210 68 236 68" strokeWidth="3" /><path d="M190 104C200 86 222 76 250 78" strokeWidth="2.500" /><path d="M208 110C218 96 238 88 262 92" strokeWidth="2.200" /><path d="M150 116C150 98 158 86 170 78" strokeWidth="2.500" /><path d="M228 114C240 106 254 102 270 106" strokeWidth="1.800" /></g>
          <g fill="none" stroke="#0c0705" strokeLinecap="round" opacity=".55" strokeWidth="2"><path d="M184 102C196 82 216 73 242 73" /><path d="M200 109C210 92 232 83 258 86" /><path d="M140 140C140 122 146 106 156 96" /></g>
        </g>

        {/* Tay bên phải hình: giới thiệu biển */}
        <g transform={`translate(352 396) rotate(${canhTay})`}>
          <path d="M-34 -22C-28 -46 22 -46 34 -12C42 20 36 76 30 112C24 134 -22 134 -28 112C-36 70 -40 20 -34 -22z" fill="url(#nv-tayao)" stroke={VIEN} strokeWidth="2.500" />
          <g transform={`translate(0 106) rotate(${cang})`}>
            {/* Xoay lòng bàn tay ra trước khi giơ lên, ngón cái hướng về phía đầu */}
            <g transform={`translate(0 134) scale(${1 - 2 * Math.min(1, Math.max(0, len))} 1)`}><BanTay /></g>
            <path d="M-19 112H19L18 136H-18z" fill="url(#nv-somi)" stroke="#bdb3a5" strokeWidth="1.500" /><circle cx="11" cy="126" r="4" fill="url(#nv-vang)" stroke="#7b5426" />
            <path d="M-29 -4C-28 -34 28 -34 29 -4L23 118C12 124 -12 124 -23 118z" fill="url(#nv-tayao)" stroke={VIEN} strokeWidth="2.500" strokeLinejoin="round" />
            <g fill="none" stroke="#000" strokeWidth="3" opacity=".35" strokeLinecap="round"><path d="M-20 14C-8 22 8 22 20 12" /><path d="M-20 32C-8 38 6 38 16 32" /></g>
            {[92, 102].map((y) => <circle key={y} cx="-16" cy={y} r="2.800" fill="url(#nv-vang)" />)}
          </g>
        </g>
      </g>
    </svg>
  );
};
