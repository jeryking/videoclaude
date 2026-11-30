/** Content for the "Terpenjara Tanpa Sedar" promo. Layout lives in TerpenjaraPromo.tsx. */
export type Rect = {x: number; y: number; w: number};
export type Line = {text: string; bold?: boolean};
export type Cue = {from: number; dur: number; size: number; lines: Line[]; holdToEnd?: boolean};

/** Source pixel size of the cover extracted from the PDF. Rects stay inside y 150–1030 (no logo/title). */
export const COVER = {w: 1052, h: 1481, src: 'assets/terpenjara/cover.png'};
export const AUTHOR = {src: 'assets/terpenjara/dai.jpg'};

export type Shot =
  | {kind: 'crop'; from: number; dur: number; a: Rect; b: Rect; light?: [number, number]; whiteOut?: number; cues: Cue[]}
  | {kind: 'author'; from: number; dur: number; cues: Cue[]}
  | {kind: 'book'; from: number; dur: number; cues: Cue[]};

export const TOTAL = 1080;
export const XFADE = 10;

export const shots: Shot[] = [
  {kind: 'crop', from: 0, dur: 135, a: {x: 0, y: 300, w: 410}, b: {x: 20, y: 310, w: 380}, light: [0.95, 1.1], cues: [
    {from: 8, dur: 50, size: 104, lines: [{text: 'Dah sedar'}, {text: 'terluka.', bold: true}]},
    {from: 62, dur: 70, size: 104, lines: [{text: 'Tapi kenapa'}, {text: 'masih tersekat?', bold: true}]},
  ]},
  {kind: 'crop', from: 135, dur: 105, a: {x: 170, y: 200, w: 330}, b: {x: 175, y: 170, w: 310}, light: [1.15, 1.25], cues: [
    {from: 10, dur: 90, size: 92, lines: [{text: 'Masih berdebar'}, {text: 'bila satu nama\nmuncul di skrin.', bold: true}]},
  ]},
  {kind: 'crop', from: 240, dur: 105, a: {x: 420, y: 480, w: 310}, b: {x: 450, y: 470, w: 290}, light: [0.9, 1.0], cues: [
    {from: 10, dur: 90, size: 96, lines: [{text: 'Masih jawab “okay”,'}, {text: 'walaupun tak.', bold: true}]},
  ]},
  {kind: 'crop', from: 345, dur: 105, a: {x: 520, y: 150, w: 490}, b: {x: 540, y: 170, w: 460}, light: [0.7, 0.8], cues: [
    {from: 10, dur: 90, size: 92, lines: [{text: 'Masih menunggu satu ayat'}, {text: 'yang mungkin\ntakkan sampai.', bold: true}]},
  ]},
  {kind: 'crop', from: 450, dur: 75, a: {x: 545, y: 172, w: 455}, b: {x: 580, y: 190, w: 420}, light: [0.8, 0.9], cues: []},
  {kind: 'crop', from: 525, dur: 120, a: {x: 600, y: 200, w: 400}, b: {x: 640, y: 230, w: 360}, light: [0.85, 0.95], cues: [
    {from: 10, dur: 105, size: 92, lines: [{text: 'Peristiwa sudah berlalu.'}, {text: 'Tetapi hati\nmasih terikat.', bold: true}]},
  ]},
  {kind: 'crop', from: 645, dur: 135, a: {x: 660, y: 220, w: 340}, b: {x: 740, y: 300, w: 240}, light: [0.95, 1.1], whiteOut: 25, cues: [
    {from: 10, dur: 100, size: 96, lines: [{text: 'Ada yang menahan kita,'}, {text: 'walaupun tiada\nyang mengunci.', bold: true}]},
  ]},
  {kind: 'author', from: 780, dur: 120, cues: [
    {from: 20, dur: 95, size: 84, lines: [{text: 'Buku terbaru'}, {text: 'Da’i Izzhar Nazri', bold: true}]},
  ]},
  {kind: 'book', from: 900, dur: 180, cues: [
    {from: 35, dur: 145, size: 80, holdToEnd: true, lines: [{text: 'Dapatkan di'}, {text: 'tanpasedar.com', bold: true}]},
  ]},
];
