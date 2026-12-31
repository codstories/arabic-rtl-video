# النص العربي على الفيديو: إصلاح الحروف المقطعة والمربعات الفارغة

> English version below: [Arabic text on video — quick fixes](#english-arabic-text-on-video--quick-fixes)

أربعة أعراض تغطي معظم مشاكل النص العربي في الفيديو، ولكل واحد سبب مختلف تمامًا. إصلاح العرض الخطأ لن يعمل، لذلك ابدأ بتحديد أي عرض عندك.

| ما تراه | السبب الحقيقي | العلاج |
| --- | --- | --- |
| مربعات فارغة أو رموز بدل الحروف | الخط المستخدم لا يحتوي على الحروف العربية | ضمّن ملف الخط في المشروع وانتظر تحميله قبل الرندر |
| حروف منفصلة، كل حرف في مكانه | محرك الرندر لا يملك محرك تشكيل (shaping engine) | ارسم النص بمحرك متصفح، أو استخدم HarfBuzz |
| النقطة في أول السطر، أو الكلام الإنجليزي مقلوب | اتجاه الأساس لم يُضبط | `dir="rtl"` على الجذر |
| فراغات غريبة داخل الكلمة | تباعد الحروف (letter-spacing) | اجعله `normal` |

## ١. الخط

المربعات الفارغة تعني أن الخط لا يحتوي على الحروف العربية أصلًا. المتصفح يبحث في الخطوط البديلة، وإن لم يجد رسمًا للحرف يرسم المربع.

الحل ليس "استخدم خطًا عربيًا" فقط، بل أن يكون الخط مشحونًا مع المشروع ومحمّلًا قبل بدء الرندر. في Remotion هناك ثلاث طرق موثقة: `@remotion/google-fonts`، أو `@remotion/fonts` لملف خط محلي في مجلد `public/`، أو `FontFace` مباشرة. من الإصدار 2.2 ينتظر Remotion تحميل الخطوط تلقائيًا عند استيراد CSS، أما الطرق الأخرى فتحتاج انتظارًا صريحًا قبل الرندر.

## ٢. التشكيل

العربي خط متصل: الحرف يتغير شكله حسب موقعه في الكلمة. تحويل الحروف إلى رسوم (shaping) ليس شيئًا يفعله كل محرك رسم. محرك المتصفح يفعله. أما الرسم على canvas في Node، أو عبر مكتبة رسم نصوص أصلية، فقد يرسم الحروف منفصلة لأن الشكل الافتراضي لكل حرف هو الشكل المعزول.

إن كنت ترسم النص خارج المتصفح، فأنت تحتاج محرك تشكيل مثل HarfBuzz بين النص والخط. وإن كنت تستطيع الرسم داخل متصفح، فافعله: هذا يحل المشكلة من جذرها بدلًا من محاولة إصلاحها.

نقطة عملية: إذا احتجت إجبار حرف على الاتصال بما قبله رغم أن القاعدة لا تقتضي ذلك، استخدم `U+200D` (ZWJ). لا تستخدم `U+0640` (التطويل) لأن له شكلًا مرئيًا يزيد طول الكلمة. هذا موثق في متطلبات تخطيط العربية والفارسية من W3C.

## ٣. الاتجاه

اتجاه النص ليس مسألة محاذاة يمين. هو الذي يحدد أي نهاية تبدأ منها الجملة، وأين تقع علامات الترقيم، وكيف يتصرف النص المخلوط عربي/إنجليزي. بدونه تظهر النقطة في غير موضعها والأرقام في غير مكانها.

توصية W3C صريحة: اضبط اتجاه الأساس بسمة `dir` على عنصر `html`، ولا تضبطه بـ CSS. وسمة `direction` في CSS موجودة، لكن MDN نفسه ينصح بتجنبها لصالح `dir`. و`unicode-bidi` أداة لمصممي تعريفات المستندات، لا للمؤلفين.

للنص القادم من المستخدم أو من بيانات وقت التشغيل، استخدم `dir="auto"` ليُكتشف الاتجاه من المحتوى.

## ٤. التباعد

`letter-spacing` يضيف مسافة بين كل حرفين. والعربي حروفه متصلة، فأي مسافة مضافة تفصل الاتصال بصريًا وتُفسد الكلمة. اجعله `normal` في أي نص عربي، ولو احتجت الكلمة أعرض، كبّر حجم الخط أو استخدم خطًا أعرض.

## قائمة فحص سريعة

- الخط العربي مشحون مع المشروع، ومحمّل قبل أول إطار.
- النص مرسوم بمحرك متصفح، أو عبر محرك تشكيل.
- `dir="rtl"` على الجذر، و`dir="auto"` على المحتوى الديناميكي.
- `letter-spacing: normal`.
- لا `unicode-bidi` يدوي.
- اختبر كلمة فيها حرف يتصل من الجهتين، مثل «بيت»، وكلمة فيها همزة، ورقمًا داخل جملة.

## الكود

قسم الكود فاضي عن قصد. لن أضع هنا مقتطفًا لم أشغّله وأرَ ناتجه. عندما يُرندر المحرك ويُنتج إطارًا فعليًا، يُضاف هنا كما هو.

## الكيت الكامل

هذا الدليل يغطي إصلاح العرض. الكيت الكامل فيه المشروع الجاهز، وإعدادات الرندر، والبرومبتات التي أنتجت عملًا فعليًا، والملاحظات التي وفّرت أسابيع من المحاولة:

<!-- اللينك بعد ما المنتج ينزل -->

---

## English: Arabic text on video — quick fixes

Four symptoms, four different causes. Fixing the wrong one is the usual reason nothing improves.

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

Sources are listed at the end of this file.

---

## المصادر

- W3C, Arabic & Persian Layout Requirements: https://www.w3.org/TR/alreq/
- W3C, Structural markup and right-to-left text in HTML: https://www.w3.org/International/questions/qa-html-dir
- MDN, `direction`: https://developer.mozilla.org/en-US/docs/Web/CSS/direction
- MDN, `unicode-bidi`: https://developer.mozilla.org/en-US/docs/Web/CSS/unicode-bidi
- MDN, `letter-spacing`: https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing
- HarfBuzz, Why do I need a shaping engine: https://harfbuzz.github.io/why-do-i-need-a-shaping-engine.html
- Remotion, Using fonts: https://www.remotion.dev/docs/fonts
