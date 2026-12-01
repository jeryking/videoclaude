import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {textOpacity} from '../textTiming';
import {AUTHOR, COVER, CUTS, Cue, CutId, Rect, Shot, XFADE} from './content';
import {DISPLAY, ensureFonts} from './fonts';

ensureFonts();

const BG = '#1a0a0d';
const CREAM = '#f3ecdf';
const WARM = '#f2c9a0';
const drift = Easing.bezier(0.33, 0, 0.67, 1);

/** Finite text cue: light lead-in line, bold emphasis, left aligned like the cover. */
const TextCue: React.FC<{cue: Cue; bottom?: number}> = ({cue, bottom = 0.25}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const opacity = cue.holdToEnd
    ? interpolate(frame, [cue.from, cue.from + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : textOpacity(frame, cue.from, cue.dur, 10);
  if (opacity === 0) return null;
  const rise = interpolate(frame - cue.from, [0, 14], [22, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{justifyContent: 'flex-end', padding: `0 ${width * 0.085}px ${height * bottom}px`, opacity, pointerEvents: 'none'}}>
    <div style={{transform: `translateY(${rise}px)`, fontFamily: DISPLAY, color: CREAM, textShadow: '0 2px 24px rgba(10,3,5,.55)'}}>
      {cue.lines.map((l, i) => <div key={i} style={{
        color: l.accent ? WARM : CREAM, marginTop: (l.gapBefore ?? 0) * cue.size,
        fontSize: (l.bold ? cue.size : cue.size * 0.62) * (l.scale ?? 1), fontWeight: l.bold ? 700 : 300,
        lineHeight: l.bold ? 1.02 : 1.25, letterSpacing: l.bold ? '-0.035em' : '-0.005em',
        whiteSpace: 'pre-line', marginBottom: l.bold ? 0 : cue.size * 0.12,
      }}>{l.text}</div>)}
    </div>
  </AbsoluteFill>;
};

/** Seeded film grain and vignette to unify upscaled crops. */
const Texture: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(random(`grain-${frame}`) * 1000);
  return <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 45%, transparent 45%, rgba(10,3,5,.72) 100%)'}} />
    <AbsoluteFill style={{opacity: 0.09, mixBlendMode: 'overlay'}}>
      <svg width="100%" height="100%"><filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} /></filter>
        <rect width="100%" height="100%" filter={`url(#g${seed})`} /></svg>
    </AbsoluteFill>
  </>;
};

const lerp = (a: Rect, b: Rect, t: number): Rect => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t});

const CropShot: React.FC<{shot: Extract<Shot, {kind: 'crop'}>}> = ({shot}) => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const t = drift(Math.min(1, frame / (shot.dur + XFADE)));
  const r = lerp(shot.a, shot.b, t);
  const scale = width / r.w;
  const [l0, l1] = shot.light ?? [1, 1];
  const light = l0 + (l1 - l0) * t;
  const white = shot.whiteOut ? interpolate(frame, [shot.dur - shot.whiteOut, shot.dur + XFADE], [0, 0.92], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)}) : 0;
  return <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
    <Img src={staticFile(COVER.src)} style={{
      position: 'absolute', left: 0, top: 0, width: COVER.w * scale, height: COVER.h * scale, maxWidth: 'none',
      transform: `translate(${-r.x * scale}px, ${-r.y * scale}px)`, filter: `brightness(${light}) contrast(1.06)`,
    }} />
    {shot.cues.length > 0 && <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(20,6,9,.82) 0%, rgba(20,6,9,.55) 28%, rgba(20,6,9,0) 52%)'}} />}
    <Texture />
    {white > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse at 55% 40%, #fff3e2 0%, ${WARM} 70%)`, opacity: white}} />}
  </AbsoluteFill>;
};

const AuthorShot: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const open = interpolate(frame, [4, 30], [100, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const zoom = interpolate(frame, [0, 130], [1.06, 1], {easing: drift});
  const dw = width * 0.6, dh = height * 0.52;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 38%, #3a1a1c 0%, ${BG} 75%)`}}>
    <div style={{position: 'absolute', left: (width - dw) / 2 - 14, top: height * 0.12 - 14, width: dw + 28, height: dh + 14,
      border: '14px solid #2a1214', borderBottom: 'none', boxShadow: `0 0 180px 20px rgba(242,201,160,.28)`}} />
    <div style={{position: 'absolute', left: (width - dw) / 2, top: height * 0.12, width: dw, height: dh, overflow: 'hidden',
      clipPath: `inset(0 ${open}% 0 0)`, background: '#e9e4dc'}}>
      <Img src={staticFile(AUTHOR.src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 8%',
        transform: `scale(${zoom})`, filter: 'sepia(.32) saturate(.9) contrast(1.04) brightness(.97)'}} />
      <AbsoluteFill style={{background: `linear-gradient(to top, ${BG} 0%, rgba(26,10,13,0) 30%)`}} />
      <AbsoluteFill style={{background: WARM, mixBlendMode: 'soft-light', opacity: 0.35}} />
    </div>
    <Texture />
  </AbsoluteFill>;
};

const BookShot: React.FC<{shot: Extract<Shot, {kind: 'book'}>}> = ({shot}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = drift(Math.min(1, frame / (shot.dur + XFADE)));
  const cta = shot.variant === 'cta';
  const turn = cta ? -7 + 7 * t : -18 + 10 * t;
  const size = cta ? 0.98 + 0.03 * t : 0.92 + 0.06 * t;
  const flash = shot.flashIn ? interpolate(frame, [0, 20], [0.92, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 0;
  const bw = width * 0.6, bh = bw * COVER.h / COVER.w;
  return <AbsoluteFill style={{background: BG, overflow: 'hidden'}}>
    <Img src={staticFile(COVER.src)} style={{position: 'absolute', inset: -80, width: width + 160, height: height + 160, objectFit: 'cover',
      filter: 'blur(60px) brightness(.22) saturate(1.1)'}} />
    <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 50% at 50% 38%, rgba(58,26,28,.5) 0%, ${BG} 85%)`}} />
    <div style={{position: 'absolute', left: (width - bw) / 2, top: height * 0.13, width: bw, height: bh, perspective: 2200}}>
      <div style={{width: '100%', height: '100%', position: 'relative',
        transform: `rotateY(${turn}deg) scale(${size})`, transformOrigin: '30% 50%',
        boxShadow: '30px 50px 90px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.6)', borderRadius: '2px 6px 6px 2px', overflow: 'hidden'}}>
        <Img src={staticFile(COVER.src)} style={{width: '100%', height: '100%', display: 'block'}} />
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '5%',
          background: 'linear-gradient(to right, rgba(0,0,0,.45), rgba(255,255,255,.08) 55%, rgba(0,0,0,.15))'}} />
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${115 - 20 * t}deg, rgba(255,240,220,0) 40%, rgba(255,240,220,.12) 52%, rgba(255,240,220,0) 64%)`}} />
      </div>
    </div>
    <Texture />
    {flash > 0 && <AbsoluteFill style={{background: '#fff3e2', opacity: flash}} />}
  </AbsoluteFill>;
};

export const TerpenjaraPromo: React.FC<{cut: CutId}> = ({cut}) => {
  const {voice, shots, openFade} = CUTS[cut];
  return <AbsoluteFill style={{background: BG}}>
    <Sequence from={voice.from}><Audio src={staticFile(voice.src)} /></Sequence>
    {shots.map((shot, i) => {
      const last = i === shots.length - 1;
      return <Sequence key={i} from={shot.from} durationInFrames={shot.dur + (last ? 0 : XFADE)}>
        <Fade frames={i === 0 ? openFade : XFADE}>
          {shot.kind === 'crop' && <CropShot shot={shot} />}
          {shot.kind === 'author' && <AuthorShot />}
          {shot.kind === 'book' && <BookShot shot={shot} />}
          {shot.cues.map((c, j) => <TextCue key={j} cue={c} bottom={shot.kind === 'author' ? 0.2 : shot.kind === 'book' ? 0.165 : 0.25} />)}
        </Fade>
      </Sequence>;
    })}
  </AbsoluteFill>;
};

/** First shot fades from black; later shots crossfade over the previous one's tail. */
const Fade: React.FC<{frames: number; children: React.ReactNode}> = ({frames, children}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, frames], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};
