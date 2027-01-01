import React, {useEffect} from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadArabicFont} from './fonts';

type Props = {headline: string; kicker?: string; previewHold?: number};

// The whole point of this component: Arabic is shaped and joined by the text
// engine, so we animate whole WORDS, never letters. Splitting an Arabic word
// into characters breaks the joins and produces isolated, wrong-looking glyphs.
export const ArabicTitle: React.FC<Props> = ({headline, kicker, previewHold = 0}) => {
  const raw = useCurrentFrame();
  // previewHold: keep the finished title on screen for the first N frames so the
  // video's first frame (which players use as the poster) is the finished look,
  // not an empty black frame. The reveal then plays from the start.
  const frame = raw < previewHold ? 60 : raw - previewHold;
  const {fps} = useVideoConfig();

  useEffect(() => {
    // Held by delayRender in fonts.ts until Cairo is ready.
    void loadArabicFont();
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
            // letter-spacing silently disconnects Arabic letters - keep it 0
            letterSpacing: 0,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            flexDirection: 'row',
          }}
        >
          {words.map((word, i) => {
            const p = spring({
              frame: frame - 8 - i * 4,
              fps,
              config: {damping: 200, mass: 0.6},
            });
            return (
              <span
                key={`${word}-${i}`}
                style={{
                  display: 'inline-block',
                  marginLeft: 22,
                  marginBottom: 6,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 46}px)`,
                  // keep every word as one unbroken run of text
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
            width: interpolate(frame, [20, 55], [0, 260], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            backgroundColor: '#2dc8b4',
            marginTop: 44,
            borderRadius: 6,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
