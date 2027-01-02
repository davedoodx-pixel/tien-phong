import {FC} from 'react';
import {Img, staticFile} from 'remotion';

export const NEN = '#12100e', INK = '#f5efe6', SOFT = '#d5c9b8', GOLD = '#cfa468', GOLD_HI = '#f1d5a6';
export const HEAD = 'Montserrat, "Be Vietnam Pro", sans-serif', BODY = '"Be Vietnam Pro", sans-serif', NUM = '"Barlow Semi Condensed"';
export type Loai = 'Ô tô' | 'Xe máy' | 'Biển vàng';

// Hình biển theo .plate trong style.css của website. nhom = [từ, đến) trên 5 số, được gạch chân vàng khi sang = 1
export const Bien: FC<{bien: string; xe: Loai; co: number; nhom?: [number, number]; sang?: number; quet?: number}> = ({bien, xe, co, nhom, sang = 0, quet = -110}) => {
  const [dau, duoi] = bien.split('-'), may = xe === 'Xe máy';
  let so = -1;
  const chu = [...duoi].map((k, i) => {
    if (k !== '.') so++;
    const trong = nhom && so >= nhom[0] && so < nhom[1];
    return <span key={i} style={{position: 'relative', color: trong && sang > 0.5 ? '#8a5a1c' : undefined}}>{k}{trong && k !== '.' && <i style={{position: 'absolute', left: '-.02em', right: '-.02em', bottom: '-.015em', height: '.065em', background: '#b9802f', transformOrigin: 'left', scale: `${sang} 1`}} />}</span>;
  });
  return (
    <span style={{position: 'relative', overflow: 'hidden', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none', width: may ? '3.7em' : '5.5em', height: may ? '2.3em' : '1.42em', gap: '.06em', font: `700 ${co}px/1 ${NUM}`, letterSpacing: '.015em', color: '#121212', background: xe === 'Biển vàng' ? 'linear-gradient(170deg,#ffd84a 30%,#edb91f)' : 'linear-gradient(170deg,#fff 30%,#e6e6e3)', borderRadius: '.16em', boxShadow: 'inset 0 0 0 .035em #fff,inset 0 0 0 .08em #2a2a2a,0 .14em .4em rgba(0,0,0,.5)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums'}}>
      {may ? <><span style={{fontSize: '.8em'}}>{dau.slice(0, 2)}-{dau.slice(2)}</span><span>{chu}</span></> : <span>{dau}-{chu}</span>}
      <span style={{position: 'absolute', inset: '-20% 0', translate: `${quet}% 0`, background: 'linear-gradient(105deg,transparent 38%,rgba(255,255,255,.95) 47%,rgba(240,201,140,.75) 53%,transparent 62%)'}} />
    </span>
  );
};

// Xe lấy từ assets của website, biển đặt đúng vị trí như .car và .bike trong style.css
export const XeGanBien: FC<{rong: number; bien?: string; xe?: Loai}> = ({rong, bien, xe = 'Ô tô'}) => {
  if (xe === 'Xe máy') {
    const [dau, duoi] = bien!.split('-');
    return (
      <div style={{position: 'relative', width: rong, height: rong * 0.5, overflow: 'hidden', borderRadius: 24}}>
        <Img src={staticFile('xe-may.webp')} style={{position: 'absolute', width: '100%', top: -rong * 0.15}} />
        <div style={{position: 'absolute', left: '63.72%', top: rong * (0.507 * 2 / 3 - 0.15), display: 'grid', justifyItems: 'center', gap: rong * 0.0095, color: '#17191f', font: `700 ${rong * 0.0605}px/.72 ${NUM}`, whiteSpace: 'nowrap', transform: 'translate(-50%,-50%) matrix(1,-.043,.355,1.13,0,0)'}}>
          <span style={{fontSize: rong * 0.056}}>{dau.slice(0, 2)}-{dau.slice(2)}</span><span>{duoi}</span>
        </div>
      </div>
    );
  }
  return (
    <div style={{position: 'relative', width: rong}}>
      <Img src={staticFile('xe.webp')} style={{width: '100%', display: 'block'}} />
      {bien && <div style={{position: 'absolute', left: '33.52%', top: '61.01%', width: '32.53%', height: '13.47%', borderRadius: '.12em', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `700 ${rong * 0.0587}px/1 ${NUM}`, letterSpacing: '.015em', color: '#121212', background: xe === 'Biển vàng' ? '#f4c531' : 'linear-gradient(170deg,#fff 30%,#e6e6e3)', boxShadow: 'inset 0 0 0 .08em #2a2a2a'}}>{bien}</div>}
    </div>
  );
};
