/** Content for the "Terpenjara Tanpa Sedar" promo. Layout lives in TerpenjaraPromo.tsx. */
export type Rect = {x: number; y: number; w: number};
export type Line = {text: string; bold?: boolean; accent?: boolean; gapBefore?: number; scale?: number};

/** Price verified on tanpasedar.com WooCommerce (product 7056, regular price 79, in stock) on 2026-12-01. */
export const PRICE = 'RM79';
/** `from` is relative to the enclosing shot. */
export type Cue = {from: number; dur: number; size: number; lines: Line[]; holdToEnd?: boolean};

/** Source pixel size of the cover extracted from the PDF. Rects stay inside y 150–1030 (no logo/title). */
export const COVER = {w: 1052, h: 1481, src: 'assets/terpenjara/cover.png'};
export const AUTHOR = {src: 'assets/terpenjara/dai.jpg'};

/**
 * SuaraBM voiceover (voice: Zephyr), 33.49s WAV. Starts at VOICE_FROM.
 * Phrase timings come from silence detection (16 speech segments = 16 script phrases);
 * absolute frames = (seconds + 0.3) × 30. See projects/terpenjara/shotlist.md.
 */
/** Final audio mix (voice + ducked piano) built by projects/terpenjara/make-mix.sh; the 0.3s voice offset is baked into mix-full.wav. */
export type Voice = {src: string; from: number};

export type Shot =
  | {kind: 'crop'; from: number; dur: number; a: Rect; b: Rect; light?: [number, number]; whiteOut?: number; cues: Cue[]}
  | {kind: 'author'; from: number; dur: number; cues: Cue[]}
  | {kind: 'book'; variant: 'reveal' | 'cta'; flashIn?: boolean; from: number; dur: number; cues: Cue[]};

export const XFADE = 10;

const fullShots: Shot[] = [
  // "Kita dah sedar kita terluka." 0.0–1.65s · "Tapi kenapa… masih rasa tersekat?" 2.28–4.73s
  {kind: 'crop', from: 0, dur: 166, a: {x: 0, y: 300, w: 410}, b: {x: 20, y: 310, w: 380}, light: [0.95, 1.1], cues: [
    {from: 9, dur: 61, size: 104, lines: [{text: 'Dah sedar'}, {text: 'terluka.', bold: true}]},
    {from: 72, dur: 90, size: 104, lines: [{text: 'Tapi kenapa'}, {text: 'masih tersekat?', bold: true}]},
  ]},
  // "Masih berdebar, bila satu nama muncul di skrin telefon." 5.72–9.14s
  {kind: 'crop', from: 166, dur: 130, a: {x: 170, y: 200, w: 330}, b: {x: 175, y: 170, w: 310}, light: [1.15, 1.25], cues: [
    {from: 10, dur: 114, size: 92, lines: [{text: 'Masih berdebar'}, {text: 'bila satu nama\nmuncul di skrin.', bold: true}]},
  ]},
  // "Masih jawab okay… walaupun hati tak okay." 10.04–12.89s
  {kind: 'crop', from: 296, dur: 114, a: {x: 420, y: 480, w: 310}, b: {x: 450, y: 470, w: 290}, light: [0.9, 1.0], cues: [
    {from: 8, dur: 98, size: 96, lines: [{text: 'Masih jawab “okay”,'}, {text: 'walaupun tak.', bold: true}]},
  ]},
  // "Masih menunggu satu ayat, yang mungkin takkan pernah sampai." 13.90–17.41s
  {kind: 'crop', from: 410, dur: 138, a: {x: 520, y: 150, w: 490}, b: {x: 545, y: 172, w: 455}, light: [0.7, 0.85], cues: [
    {from: 8, dur: 122, size: 92, lines: [{text: 'Masih menunggu satu ayat'}, {text: 'yang mungkin\ntakkan sampai.', bold: true}]},
  ]},
  // "Peristiwa sudah berlalu. Tetapi hati masih terikat." 18.49–22.23s
  {kind: 'crop', from: 548, dur: 140, a: {x: 560, y: 180, w: 440}, b: {x: 640, y: 230, w: 360}, light: [0.85, 0.95], cues: [
    {from: 8, dur: 128, size: 92, lines: [{text: 'Peristiwa sudah berlalu.'}, {text: 'Tetapi hati\nmasih terikat.', bold: true}]},
  ]},
  // "Ada yang menahan kita, walaupun tiada yang mengunci." 23.00–25.85s
  {kind: 'crop', from: 688, dur: 112, a: {x: 660, y: 220, w: 340}, b: {x: 740, y: 300, w: 240}, light: [0.95, 1.1], whiteOut: 25, cues: [
    {from: 6, dur: 91, size: 96, lines: [{text: 'Ada yang menahan kita,'}, {text: 'walaupun tiada\nyang mengunci.', bold: true}]},
  ]},
  // "Terpenjara Tanpa Sedar." 26.73–28.07s — the cover itself carries the title; no added text.
  {kind: 'book', variant: 'reveal', flashIn: true, from: 800, dur: 72, cues: []},
  // "Buku terbaru Da'i Izzhar Nazri." 28.54–30.63s
  {kind: 'author', from: 872, dur: 78, cues: [
    {from: 4, dur: 74, size: 84, lines: [{text: 'Buku terbaru'}, {text: 'Da’i Izzhar Nazri', bold: true}]},
  ]},
  // "Dapatkan di tanpasedar dot com." 31.17–33.18s, then a held end card.
  {kind: 'book', variant: 'cta', from: 950, dur: 130, cues: [
    {from: 2, dur: 128, size: 80, holdToEnd: true, lines: [{text: 'Dapatkan di'}, {text: 'tanpasedar.com', bold: true}, {text: PRICE, bold: true, accent: true, gapBefore: 0.4, scale: 1.3}]},
  ]},
];

/**
 * 15s ad cut. Voice = projects/terpenjara/make-vo-15s.sh output, starting at frame 0.
 * Speech in the cut (s): A 0.15–1.80 · B 2.18–4.63 · C 5.12–7.97 · D1 8.44–9.78 · D2 10.13–12.22 · E 12.58–14.59.
 */
const shortShots: Shot[] = [
  // "Kita dah sedar kita terluka." · "Tapi kenapa… masih rasa tersekat?"
  {kind: 'crop', from: 0, dur: 148, a: {x: 0, y: 300, w: 410}, b: {x: 20, y: 310, w: 380}, light: [1.0, 1.15], cues: [
    {from: 4, dur: 58, size: 104, lines: [{text: 'Dah sedar'}, {text: 'terluka.', bold: true}]},
    {from: 63, dur: 82, size: 104, lines: [{text: 'Tapi kenapa'}, {text: 'masih tersekat?', bold: true}]},
  ]},
  // "Ada yang menahan kita, walaupun tiada yang mengunci."
  {kind: 'crop', from: 148, dur: 97, a: {x: 600, y: 200, w: 400}, b: {x: 740, y: 300, w: 240}, light: [0.9, 1.1], whiteOut: 18, cues: [
    {from: 4, dur: 88, size: 96, lines: [{text: 'Ada yang menahan kita,'}, {text: 'walaupun tiada\nyang mengunci.', bold: true}]},
  ]},
  // "Terpenjara Tanpa Sedar." — title is on the cover.
  {kind: 'book', variant: 'reveal', flashIn: true, from: 245, dur: 55, cues: []},
  // "Buku terbaru Da'i Izzhar Nazri."
  {kind: 'author', from: 300, dur: 70, cues: [
    {from: 2, dur: 68, size: 84, lines: [{text: 'Buku terbaru'}, {text: 'Da’i Izzhar Nazri', bold: true}]},
  ]},
  // "Dapatkan di tanpasedar dot com."
  {kind: 'book', variant: 'cta', from: 370, dur: 80, cues: [
    {from: 2, dur: 78, size: 80, holdToEnd: true, lines: [{text: 'Dapatkan di'}, {text: 'tanpasedar.com', bold: true}, {text: PRICE, bold: true, accent: true, gapBefore: 0.4, scale: 1.3}]},
  ]},
];

/** openFade: frames of fade-from-black on the first shot (ads need a visible first frame). */
export type Cut = {total: number; voice: Voice; shots: Shot[]; openFade: number};
export const CUTS = {
  full: {total: 1080, voice: {src: 'assets/terpenjara/mix-full.wav', from: 0}, shots: fullShots, openFade: 20},
  ad15: {total: 450, voice: {src: 'assets/terpenjara/mix-15s.wav', from: 0}, shots: shortShots, openFade: 3},
} satisfies Record<string, Cut>;
export type CutId = keyof typeof CUTS;
