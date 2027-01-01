# عنوان عربي متحرك في Remotion — RTL، كلمة كلمة، بخط القاهرة

كومبوننت واحد بيعرض عنوان عربي على الفيديو صح: الحروف متصلة، السطر من اليمين لليسار، والكلمات بتظهر واحدة ورا التانية. الفونت (Cairo) مشحون مع المشروع ومحمّل قبل أول فريم، فمفيش مربعات فاضية ولا حروف مقطّعة.

![النتيجة](preview.png)

## التشغيل

```bash
npm install
npx remotion studio index.ts
npx remotion still index.ts ArabicTitle out/preview.png --frame=100
npx remotion render index.ts ArabicTitle out/title.mp4
```

محتاج Node 18 أو أحدث. مفيش أي خدمة مدفوعة ومفيش حساب.

## اللي جواه

- `ArabicTitle.tsx` — الكومبوننت: عنوان، سطر تمهيدي اختياري، لون التمييز، حجم الخط، سرعة ظهور الكلمات
- `fonts.ts` — تحميل Cairo مع `delayRender`، فالرندر بيستنى الفونت قبل أول فريم
- `public/fonts/Cairo.ttf` و`OFL.txt` — الخط وترخيصه
- `Root.tsx` — كومبوزيشن `ArabicTitle` جاهز للتعديل

## الأربع حاجات اللي بتكسر العربي على الفيديو

| اللي بتشوفه | السبب | الحل |
| --- | --- | --- |
| مربعات فاضية | الفونت مالوش حروف عربية | اشحن الفونت واستنى تحميله |
| حروف مقطّعة | مفيش محرك تشكيل | ارسم في محرك متصفح (Remotion بيعمل كده) |
| النقطة في الأول والكلام مقلوب | الاتجاه مش متظبط | `dir="rtl"` على الجذر |
| فراغات جوه الكلمة | `letter-spacing` | سيبه `normal` |

قاعدتان مهمتان: حرّك الكلمات كاملة ومتقسمش الكلمة لحروف، لأن ده بيكسر الوصل. وخلّي `letter-spacing` صفر.

## الترخيص

الكود MIT. خط Cairo تحت SIL Open Font License، وملف الترخيص جوه `public/fonts/OFL.txt`.

---

# Arabic title animation for Remotion — RTL, word by word, Cairo font

One component that renders Arabic titles on video correctly: letters joined, line right to left, words animating one after another. The Cairo font ships with the project and is loaded before the first frame, so there are no empty boxes and no disconnected letters.

## Run it

```bash
npm install
npx remotion studio index.ts
npx remotion still index.ts ArabicTitle out/preview.png --frame=100
npx remotion render index.ts ArabicTitle out/title.mp4
```

Node 18 or newer. No paid service, no account.

## What is in here

- `ArabicTitle.tsx` — the component: headline, optional kicker, accent colour, font size, word speed
- `fonts.ts` — loads Cairo with `delayRender`, so the render waits for the font before frame one
- `public/fonts/Cairo.ttf` and `OFL.txt` — the font and its licence
- `Root.tsx` — an `ArabicTitle` composition ready to edit

## The four things that break Arabic on video

| What you see | Cause | Fix |
| --- | --- | --- |
| Empty boxes | The font has no Arabic glyphs | Ship the font and wait for it to load |
| Disconnected letters | No shaping engine | Render in a browser engine (Remotion does) |
| Full stop at the wrong end | Base direction unset | `dir="rtl"` on the root |
| Gaps inside a word | `letter-spacing` | Set it to `normal` |

Two rules that matter: animate whole words and never split an Arabic word into characters, because that breaks the joins, and keep `letter-spacing` at zero.

## Licence

Code is MIT. Cairo is under the SIL Open Font License; the licence file is in `public/fonts/OFL.txt`.

---

النسخة الكاملة — بالعداد، وستة أنماط للكاونتر، والكليبات الجاهزة — على Getly: https://www.getly.store/product/arabic-vertical-video-kit-animated-rtl-titles-and-counter-for-remotion
