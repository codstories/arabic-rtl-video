# النص العربي على الفيديو: إصلاح الحروف المقطعة والمربعات الفارغة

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

هذا الكود هو ما أنتج الإطارات الموجودة في `samples/` فعلًا. شغّلته على Remotion 4 وReact 18، والمخرج 1080×1920 بـ30 إطارًا في الثانية. لم أضع هنا مقتطفًا لم أرَ ناتجه.

### ١. تحميل الخط قبل أول إطار

```ts
// src/fonts.ts
import {staticFile} from 'remotion';

export const loadArabicFont = async (): Promise<void> => {
  const face = new FontFace('Cairo', `url(${staticFile('fonts/Cairo.ttf')})`);
  await face.load();
  (document.fonts as unknown as {add: (f: FontFace) => void}).add(face);
  await document.fonts.ready;
};
```

بدون `await` قبل أول إطار، الإطار صفر يُرسم بخط بديل ويمكن أن تخرج الحروف منفصلة. لذلك المكوّن يخفي النص (`visibility: hidden`) حتى ينتهي التحميل.

### ٢. العنوان كلمة كلمة

```tsx
// src/ArabicTitle.tsx
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadArabicFont} from './fonts';

export const ArabicTitle: React.FC<{headline: string; kicker?: string}> = ({headline, kicker}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    loadArabicFont().then(() => setReady(true));
  }, []);

  const words = headline.trim().split(/\s+/);

  return (
    <AbsoluteFill style={{backgroundColor: '#0b0d0e'}}>
      <AbsoluteFill
        style={{
          padding: '0 90px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      >
        {kicker ? (
          <div
            style={{
              fontFamily: 'Cairo',
              fontSize: 46,
              color: '#2dc8b4',
              marginBottom: 34,
              direction: 'rtl',
              opacity: interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'}),
            }}
          >
            {kicker}
          </div>
        ) : null}

        <div
          dir="rtl"
          style={{
            fontFamily: 'Cairo',
            fontWeight: 800,
            fontSize: 96,
            lineHeight: 1.45,
            color: '#f3f1ec',
            textAlign: 'right',
            letterSpacing: 0,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            flexDirection: 'row',
            visibility: ready ? 'visible' : 'hidden',
          }}
        >
          {words.map((word, i) => {
            const p = spring({frame: frame - 8 - i * 4, fps, config: {damping: 200, mass: 0.6}});
            return (
              <span
                key={`${word}-${i}`}
                style={{
                  display: 'inline-block',
                  marginLeft: 22,
                  marginBottom: 6,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 46}px)`,
                  whiteSpace: 'nowrap',
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        <div
          style={{
            height: 10,
            width: interpolate(frame, [20, 55], [0, 260], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            backgroundColor: '#2dc8b4',
            marginTop: 44,
            borderRadius: 6,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
```

ثلاث نقاط هنا هي التي تُفسد النتيجة لو غيّرتها:

- `flexDirection: 'row'` وليس `row-reverse`. مع `dir="rtl"` المتصفح يرتب الكلمات من اليمين أصلًا، و`row-reverse` يقلبها مرتين فتصير الكلمات معكوسة الترتيب.
- التحريك على `words` لا على الحروف. تقسيم الكلمة العربية إلى حروف يفصل الاتصال.
- `letterSpacing: 0` و`whiteSpace: 'nowrap'` لكل كلمة.

### ٣. العدّاد فوق الرأس

```tsx
// src/CounterOverHead.tsx (المنطق الأساسي)
const progress = interpolate(frame, [0, durationInFrames * 0.55], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const shown = Math.round(value * progress);
```

الرقم كبير (`fontSize: 340`, `fontWeight: 900`) بلون التمييز، وتحته السطر العربي بخط Cairo، و`fontVariantNumeric: 'tabular-nums'` حتى لا يهتز عرض الرقم وهو يصعد.

### ٤. أوامر التشغيل التي استخدمتها

```bash
npm install
npx remotion still ArabicTitle out/frame.png --frame=60
npx remotion render ArabicTitle out/demo.mp4
```

### ملاحظة عن الأرقام

اكتب الأرقام في العنوان بالأرقام اللاتينية: `24`. عندي خرجت `٢٤` العربية الهندية في خط Cairo بشكل يشبه `٤٣` في الرندر، وهي أسهل غلطة تمرّ دون ملاحظة. راجع الرقم في أول إطار قبل التصدير.

## الكيت الكامل

هذا الدليل يغطي إصلاح العرض. الكيت الكامل فيه المشروع الجاهز، وإعدادات الرندر، والبرومبتات التي أنتجت عملًا فعليًا، والملاحظات التي وفّرت أسابيع من المحاولة:

https://jokramro.gumroad.com/l/arabic-vertical-video-kit

## المصادر

- W3C, Arabic & Persian Layout Requirements: https://www.w3.org/TR/alreq/
- W3C, Structural markup and right-to-left text in HTML: https://www.w3.org/International/questions/qa-html-dir
- MDN, `direction`: https://developer.mozilla.org/en-US/docs/Web/CSS/direction
- MDN, `unicode-bidi`: https://developer.mozilla.org/en-US/docs/Web/CSS/unicode-bidi
- MDN, `letter-spacing`: https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing
- HarfBuzz, Why do I need a shaping engine: https://harfbuzz.github.io/why-do-i-need-a-shaping-engine.html
- Remotion, Using fonts: https://www.remotion.dev/docs/fonts
