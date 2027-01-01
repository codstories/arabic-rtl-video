# Arabic text on video: quick fixes


Fixing Arabic text in a video pipeline usually fails because the symptom gets diagnosed as the wrong problem. Four symptoms, four different causes, and what to do about each.


| What you see | What it actually is | Fix |
| --- | --- | --- |
| Empty boxes or tofu instead of letters | The font you render with has no Arabic glyphs | Ship the font with the project and wait for it to load before the first frame |
| Letters rendered disconnected | No shaping engine: Arabic is cursive, and glyphs have to be joined | Render in a browser engine, or put HarfBuzz in front |
| Full stop at the wrong end, English reversed | Base direction is unset | Set `dir` on the root element, not in CSS |
| Gaps inside a word | `letter-spacing` is adding space between characters | Set it to `normal` |


**Fonts.** Tofu is coverage, not styling. Bundle the font file, load it, and block the render until it is ready. Remotion documents three routes: `@remotion/google-fonts`, `@remotion/fonts` for a local file in `public/`, or the `FontFace` API directly. Since v2.2, Remotion waits for fonts imported through CSS; the other routes need an explicit wait.


**Shaping.** A browser shapes Arabic. Native canvas text drawing and most Node text stacks do not, which is why ffmpeg-and-canvas pipelines produce isolated letters. Either render inside a browser engine or add a shaping engine (HarfBuzz) between the text and the font. If you need to force a join that the rules would not produce, use `U+200D` (ZWJ), not `U+0640` (tatweel), which adds a visible glyph.


**Direction.** Base direction decides where a sentence starts, where punctuation lands, and how mixed Arabic/English resolves. W3C is explicit: set `dir` on the `html` element and do not set base direction in CSS. Use `dir="auto"` for text that arrives at runtime.


**Spacing.** `letter-spacing` inserts space between characters. Arabic joins them, so added space visually breaks the join. If a line needs to be wider, raise the font size.


Sources: W3C Arabic & Persian Layout Requirements; W3C structural markup and RTL text; MDN direction, unicode-bidi and letter-spacing; HarfBuzz manual; Remotion font docs.


---



---

## The kit

A working Remotion project that already renders Arabic vertical video correctly: animated RTL titles word by word, a counter template, the Cairo font and a demo render. If you would rather start from something that renders than from a bug report:

https://www.getly.store/product/arabic-vertical-video-kit-animated-rtl-titles-and-counter-for-remotion
