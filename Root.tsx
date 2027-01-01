import React from 'react';
import {Composition} from 'remotion';
import {ArabicTitle} from './ArabicTitle';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ArabicTitle"
      component={ArabicTitle}
      durationInFrames={135}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        headline: 'كل كدبة بتفضل فوق دماغك 24 ساعة',
        kicker: 'قصة قصيرة',
        previewHold: 15,
      }}
    />
  );
};
