import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/barlow-semi-condensed/700.css';
import {Audio} from '@remotion/media';
import {FC, useEffect, useState} from 'react';
import {AbsoluteFill, Easing, Img, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {NhanVat} from './NhanVat';
import {Bien, GOLD, GOLD_HI, INK, NEN, SOFT, HEAD, BODY, Loai, XeGanBien} from './Bien';

export const FPS = 30;
type Canh = {mieng: number[]; moc: number[]; tieuDe?: [string, string]; loai: string; cau: [string, string][]; am: string; giay: number; bien?: string; xe?: Loai; nhom?: [number, number]; ghi?: string; y?: string[]};
export type TapProps = {tap: {so: number; hook: string[]; nhan: string; phan: string; canh: Canh[]}};

// Khoảng nghỉ sau mỗi câu (giây): cảnh tổng hợp để lâu hơn cho người xem kịp chọn
const NGHI: Record<string, number> = {hook: 0.25, 'van-de': 0.3, bien: 0.4, 'tong-hop': 1.1, 'loi-the': 0.35, 'keu-goi': 1.3};
export const chia = (tap: TapProps['tap']) => {
  let t = 0;
  const moc = tap.canh.map((c) => { const from = t, dai = Math.round((c.giay + (NGHI[c.loai] ?? 0.4)) * FPS); t += dai; return {from, dai}; });
  return {moc, tong: Math.max(1, t)};
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const em = Easing.bezier(0.16, 1, 0.3, 1);
const hien = (f: number, tu: number, dai = 14) => ({
  opacity: interpolate(f, [tu, tu + dai * 0.6], [0, 1], clamp),
  translate: `0px ${interpolate(f, [tu, tu + dai], [46, 0], {...clamp, easing: em})}px`,
});

const useFonts = () => {
  const [h] = useState(() => delayRender('Tải phông chữ'));
  useEffect(() => {
    const mau = 'Thích đuôi ưng ý ở Bắc Ninh 0123456789';
    Promise.all(['800 40px Montserrat', '700 40px Montserrat', '600 40px "Be Vietnam Pro"', '700 40px "Be Vietnam Pro"', '700 40px "Barlow Semi Condensed"'].map((f) => document.fonts.load(f, mau)))
      .then((x) => { if (x.some((y) => !y.length)) throw new Error('Thiếu phông chữ'); continueRender(h); });
  }, [h]);
};

const vang = {background: 'linear-gradient(100deg,#c1935a,#f0d2a0 45%,#c99b60)'};

const Nen = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: NEN}}>
      <AbsoluteFill style={{background: 'radial-gradient(75% 30% at 50% 60%, rgba(207,164,104,.20), transparent 75%), linear-gradient(180deg, transparent 72%, rgba(207,164,104,.10) 100%)'}} />
      <AbsoluteFill style={{inset: '0 -260px', width: 'auto', translate: `${interpolate(f, [0, 1600], [-60, 120])}px 0px`, background: 'linear-gradient(118deg,transparent 8%,rgba(207,164,104,.20) 17%,transparent 27%,transparent 58%,rgba(207,164,104,.13) 68%,transparent 79%)'}} />
    </AbsoluteFill>
  );
};

const Dau: FC<{tap: TapProps['tap']}> = ({tap}) => (
  <div style={{position: 'absolute', top: 150, left: 70, right: 70, display: 'flex', alignItems: 'center', gap: 24}}>
    <Img src={staticFile('logo.webp')} style={{width: 150}} />
    <div style={{fontFamily: HEAD, lineHeight: 1.3}}>
      <div style={{fontSize: 34, fontWeight: 800, color: GOLD_HI}}>{tap.nhan}</div>
      <div style={{fontSize: 28, fontWeight: 700, color: SOFT}}>Kho biển Tiên Phong{tap.phan && ` · Phần ${tap.phan}`}</div>
    </div>
  </div>
);

const PhuDe: FC<{c: Canh}> = ({c}) => {
  const f = useCurrentFrame();
  let i = 0;
  while (i < c.cau.length - 1 && f / FPS >= c.moc[i + 1]) i++;
  return (
    <div style={{position: 'absolute', left: 400, width: 540, top: 1305, height: 235, display: 'flex', alignItems: 'center'}}>
      <div style={{position: 'relative', background: 'rgba(12,11,10,.92)', border: `3px solid ${GOLD}`, padding: '16px 28px 20px', borderRadius: 24}}>
        <svg width="34" height="40" viewBox="0 0 34 40" style={{position: 'absolute', left: -32, top: 48}}><path d="M34 2L3 20l31 17" fill="#0e0c0b" stroke={GOLD} strokeWidth="3" /></svg>
        <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 28, color: GOLD}}>Tiên Phong</div>
        <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 44, lineHeight: 1.32, color: '#fff', textWrap: 'balance'}}>{c.cau[i][1]}</div>
      </div>
    </div>
  );
};

export const Hook: FC<TapProps> = ({tap}) => {
  useFonts();
  return (
    <AbsoluteFill><Nen /><Dau tap={tap} /><HookChu tap={tap} />
      <div style={{position: 'absolute', left: 10, bottom: 0}}><Sequence from={-30} layout="none"><NhanVat rong={560} mieng={[]} goc={0} tay="chi" /></Sequence></div>
    </AbsoluteFill>
  );
};
// Khung đầu đã đủ chữ để dùng làm ảnh bìa, chỉ chuyển động nhẹ sau đó
const HookChu: FC<TapProps> = ({tap}) => {
  const f = useCurrentFrame();
  const so = tap.hook.find((d) => d.startsWith('*'))?.replace(/\*/g, '') ?? '', cacBien = tap.canh.filter((c) => c.bien);
  const day = (c: Canh) => c.bien!.split('-')[1].replace('.', ''), mau = cacBien.find((c) => so.length > 1 && day(c).includes(so)) ?? cacBien[0];
  const che = () => { const d = day(mau), i = so.length > 1 && d.includes(so) ? d.lastIndexOf(so) : 3, n = so.length > 1 && d.includes(so) ? so.length : 2;
    const x = [...d].map((k, j) => (j >= i && j < i + n ? k : '?')).join(''); return `${mau.bien!.split('-')[0]}-${x.slice(0, 3)}.${x.slice(3)}`; };
  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: 300, fontFamily: HEAD, fontWeight: 800, fontSize: 92, lineHeight: 1.2, color: INK, letterSpacing: '-.01em'}}>
        {tap.hook.map((d) => d.startsWith('*')
          ? <div key={d} style={{fontFamily: '"Barlow Semi Condensed"', fontSize: 330, lineHeight: 0.92, letterSpacing: 0, ...vang, backgroundClip: 'text', color: 'transparent', width: 'fit-content', transformOrigin: 'left center', scale: String(interpolate(f, [0, 12, 30], [1, 1.07, 1], {...clamp, easing: Easing.inOut(Easing.quad)}))}}>{d.slice(1, -1)}</div>
          : <div key={d}>{d}</div>)}
      </div>
      {mau && <div style={{position: 'absolute', left: 330, top: 940, width: 700, scale: String(interpolate(f, [0, 110], [1, 1.05], clamp))}}><XeGanBien rong={700} xe={mau.xe} bien={che()} /></div>}
    </>
  );
};

const CanhBien: FC<{c: Canh; thu: number; tong: number}> = ({c, thu, tong}) => {
  const f = useCurrentFrame();
  const may = c.xe === 'Xe máy';
  const sang = c.moc[1] * FPS; // tới vế nhận xét thì mới tô nhóm số
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 312, display: 'flex', alignItems: 'baseline', gap: 16, fontFamily: HEAD, fontWeight: 800, ...hien(f, 0)}}>
        <span style={{fontSize: 58, color: GOLD_HI}}>Biển {thu}</span><span style={{fontSize: 36, color: SOFT}}>/ {tong}</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 412, display: 'flex', justifyContent: 'center', opacity: interpolate(f, [0, 5], [0, 1], clamp), scale: String(interpolate(f, [0, 16], [1.18, 1], {...clamp, easing: em}))}}>
        <Bien bien={c.bien!} xe={c.xe!} co={may ? 175 : 173} nhom={c.nhom} sang={interpolate(f, [sang, sang + 9], [0, 1], clamp)} quet={interpolate(f, [8, 30], [-110, 110], clamp)} />
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: may ? 850 : 705, display: 'flex', justifyContent: 'center', ...hien(f, sang + 2)}}>
        <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: 50, color: '#1d1408', ...vang, borderRadius: 16, padding: '12px 36px', whiteSpace: 'nowrap'}}>{c.ghi}</span>
      </div>
      <div style={{position: 'absolute', left: may ? 230 : 170, top: may ? 945 : 820, ...hien(f, 3, 18)}}><XeGanBien rong={may ? 660 : 740} bien={c.bien} xe={c.xe} /></div>
    </>
  );
};

const LuoiBien: FC<{ds: Canh[]; top: number; to?: boolean}> = ({ds, top, to}) => {
  const f = useCurrentFrame();
  const may = ds[0].xe === 'Xe máy', hai = may || ds.length > 5;
  return (
    <div style={{position: 'absolute', left: 70, right: hai ? 70 : 120, top, display: 'grid', gridTemplateColumns: hai ? '1fr 1fr' : '1fr', gap: may ? 26 : hai ? 34 : 20}}>
      {ds.map((c, i) => (
        <div key={c.bien} style={{display: 'flex', alignItems: 'center', gap: hai ? 16 : 36, ...hien(f, i * 4)}}>
          <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: hai ? 46 : 70, color: GOLD_HI, width: hai ? 34 : 60, textAlign: 'center'}}>{i + 1}</span>
          <Bien bien={c.bien!} xe={c.xe!} co={may ? (ds.length > 6 ? 70 : ds.length < 4 ? 100 : 92) : hai ? 72 : to ? 104 : 96} />
        </div>
      ))}
    </div>
  );
};

const VanDe: FC<{tap: TapProps['tap']; c: Canh}> = ({tap, c}) => {
  const f = useCurrentFrame();
  const ds = tap.canh.filter((x) => x.bien);
  const doi = Math.round((c.giay * FPS) / 2.1 / ds.length); // lướt nhanh ba số đầu của các biển trong tập
  const x = ds[Math.min(ds.length - 1, Math.floor(f / doi))];
  const [a, b] = x.bien!.split('-')[1].split('.');
  const chung = ds.every((y) => y.bien!.endsWith(b));
  const lat = Math.floor(f / doi) < ds.length ? f % doi : doi;
  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: 330, fontFamily: HEAD, fontWeight: 800, fontSize: 72, lineHeight: 1.25, color: INK, ...hien(f, 0)}}>
        {chung && !c.tieuDe ? <>Cùng đuôi {b},<br /><span style={{color: GOLD_HI}}>khác ba số đầu</span></> : c.tieuDe ? <>{c.tieuDe[0]}<br /><span style={{color: GOLD_HI}}>{c.tieuDe[1]}</span></> : tap.nhan}
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 660, height: 360, borderRadius: 28, background: x.xe === 'Biển vàng' ? 'linear-gradient(170deg,#ffd84a 30%,#edb91f)' : 'linear-gradient(170deg,#fff 30%,#e6e6e3)', boxShadow: 'inset 0 0 0 9px #fff, inset 0 0 0 18px #2a2a2a, 0 30px 80px rgba(0,0,0,.6)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: '"Barlow Semi Condensed"', fontWeight: 700, fontSize: 285, lineHeight: 1, color: '#121212', fontVariantNumeric: 'tabular-nums'}}>
        <span style={{display: 'inline-block', translate: `0px ${interpolate(lat, [0, 5], [70, 0], {...clamp, easing: em})}px`, opacity: interpolate(lat, [0, 4], [0.15, 1], clamp)}}>{a}</span><span>.</span><span style={{color: chung && !c.tieuDe ? '#9a6a2b' : undefined}}>{b}</span>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 1100, display: 'flex', justifyContent: 'center', ...hien(f, c.moc[c.moc.length - 1] * FPS)}}>
        <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: '#1d1408', ...vang, borderRadius: 16, padding: '14px 36px', whiteSpace: 'nowrap'}}>{ds.length} biển, các bác chọn biển nào?</span>
      </div>
    </>
  );
};

const LoiThe: FC<{c: Canh}> = ({c}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: 310, fontFamily: HEAD, fontWeight: 800, fontSize: 70, lineHeight: 1.25, color: GOLD_HI, ...hien(f, 0)}}>Tổng kho<br />Biển Số Đẹp Tiên Phong</div>
      <div style={{position: 'absolute', left: 70, right: 110, top: 540, display: 'grid', gap: 22}}>
        {c.y!.map((y, i) => (
          <div key={y} style={{display: 'flex', alignItems: 'center', gap: 28, background: 'rgba(27,24,21,.92)', border: '2px solid #665742', borderRadius: 18, padding: '24px 32px', ...hien(f, [0.1, c.moc[2], c.moc[2] + 0.5][i] * FPS)}}>
            <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12.5 5.500 5.500L20 7" /></svg>
            <span style={{fontFamily: BODY, fontWeight: 700, fontSize: 46, color: INK}}>{y}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 70, right: 110, top: 930, borderRadius: 18, padding: '28px 34px', ...vang, fontFamily: BODY, fontWeight: 700, fontSize: 46, lineHeight: 1.35, color: '#1d1408', ...hien(f, c.moc[3] * FPS)}}>Biển trúng đấu giá được chuyển nhượng kèm theo xe đã gắn biển</div>
    </>
  );
};

const KeuGoi: FC<{ds: Canh[]}> = ({ds}) => {
  return (
    <>
      <div style={{position: 'absolute', left: 70, right: 70, top: 310, fontFamily: HEAD, fontWeight: 800, fontSize: 76, lineHeight: 1.2, color: INK}}>Các bác ưng biển nào?<br /><span style={{color: GOLD_HI}}>Nhắn cho Tiên Phong</span></div>
      <LuoiBien ds={ds} top={525} />
    </>
  );
};

export const Tap: FC<TapProps> = ({tap}) => {
  useFonts();
  const {moc} = chia(tap);
  const ds = tap.canh.filter((c) => c.bien);
  return (
    <AbsoluteFill>
      <Nen />
      <Dau tap={tap} />
      {tap.canh.map((c, i) => (
        <Sequence key={i} name={c.bien ?? c.loai} from={moc[i].from} durationInFrames={moc[i].dai}>
          {c.loai === 'hook' && <HookChu tap={tap} />}
          {c.loai === 'van-de' && <VanDe tap={tap} c={c} />}
          {c.loai === 'bien' && <CanhBien c={c} thu={ds.indexOf(c) + 1} tong={ds.length} />}
          {c.loai === 'tong-hop' && <><div style={{position: 'absolute', left: 70, top: 320, fontFamily: HEAD, fontWeight: 800, fontSize: 76, color: GOLD_HI}}>Các bác chọn số nào?</div><LuoiBien ds={ds} top={440} to /></>}
          {c.loai === 'loi-the' && <LoiThe c={c} />}
          {c.loai === 'keu-goi' && <KeuGoi ds={ds} />}
          <div style={{position: 'absolute', left: c.loai === 'hook' ? 10 : 20, bottom: 0}}><NhanVat rong={c.loai === 'hook' ? 560 : 400} mieng={c.mieng} goc={moc[i].from} tay={['bien', 'hook', 'keu-goi'].includes(c.loai) ? 'chi' : 'nghi'} /></div>
          {c.loai !== 'hook' && <PhuDe c={c} />}
          <Audio src={staticFile(c.am)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
