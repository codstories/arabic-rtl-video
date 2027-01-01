import {continueRender, delayRender, staticFile} from 'remotion';

// Cairo (SIL Open Font License) ships in public/fonts.
// delayRender holds the render until the font is really loaded, so frame zero
// is never a fallback font. Without this, the first frames render in a system
// font and Arabic can come out disconnected or as empty boxes.
let handle: number | null = null;

export const loadArabicFont = (): Promise<void> => {
  if (handle !== null) {
    return Promise.resolve();
  }
  handle = delayRender('Loading Cairo');

  return (async () => {
    const face = new FontFace('Cairo', `url(${staticFile('fonts/Cairo.ttf')})`);
    await face.load();
    (document.fonts as unknown as {add: (f: FontFace) => void}).add(face);
    await document.fonts.ready;
    if (handle !== null) {
      continueRender(handle);
      handle = null;
    }
  })();
};
