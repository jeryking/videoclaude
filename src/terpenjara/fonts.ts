import {continueRender, delayRender, staticFile} from 'remotion';

export const DISPLAY = 'TerpenjaraDisplay';
const faces: [string, string][] = [['InterDisplay-Light.otf', '300'], ['InterDisplay-SemiBold.otf', '600'], ['InterDisplay-Bold.otf', '700']];
let started = false;

/** Load local Inter Display files before the first frame renders, for reproducible exports. */
export const ensureFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Loading Inter Display');
  Promise.all(faces.map(([file, weight]) =>
    new FontFace(DISPLAY, `url(${staticFile(`fonts/inter/${file}`)})`, {weight}).load().then(f => document.fonts.add(f)),
  )).then(() => continueRender(handle)).catch(err => {console.error(err); continueRender(handle);});
};
