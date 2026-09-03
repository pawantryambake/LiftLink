import React from 'react';

/**
 * @component Logo
 * @description Centralized LiftLink brand logo component.
 * Uses mix-blend-mode: multiply (inline style, guaranteed cross-browser)
 * to dissolve the white PNG background on any light surface.
 *
 * @param {boolean} showText  - Show the LIFTLINK wordmark. Default: true.
 * @param {'sm'|'md'|'lg'} size - Icon size preset. Default: 'md'.
 * @param {string} textColor  - CSS color value for the wordmark. Default: '#242428'.
 * @param {string} className  - Extra wrapper className.
 * @param {boolean} darkBg    - Set true on dark panels — skips blend mode, wraps icon in white chip.
 */
const Logo = ({
  showText = true,
  size = 'md',
  textColor = '#242428',
  className = '',
  darkBg = false,
}) => {
  const sizeMap = {
    sm: { iconPx: 26, fontSize: '17px', letterSpacing: '0.14em' },
    md: { iconPx: 34, fontSize: '22px', letterSpacing: '0.14em' },
    lg: { iconPx: 44, fontSize: '28px', letterSpacing: '0.14em' },
  };

  const { iconPx, fontSize, letterSpacing } = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={className}
      style={{ display: 'flex', alignItems: 'center', gap: 10 }}
    >
      {darkBg ? (
        /* Dark panel — tight white chip for legibility */
        <div
          style={{
            background: '#fff',
            borderRadius: 7,
            padding: 5,
            flexShrink: 0,
            lineHeight: 0,
          }}
        >
          <img
            src="/liftlink-logo.png"
            alt="LiftLink"
            width={iconPx}
            height={iconPx}
            style={{ objectFit: 'contain', mixBlendMode: 'multiply', display: 'block' }}
            draggable={false}
          />
        </div>
      ) : (
        /* Light panel — multiply blend removes white box entirely */
        <img
          src="/liftlink-logo.png"
          alt="LiftLink"
          width={iconPx}
          height={iconPx}
          style={{ objectFit: 'contain', mixBlendMode: 'multiply', flexShrink: 0 }}
          draggable={false}
        />
      )}

      {showText && (
        <span
          style={{
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            fontSize,
            letterSpacing,
            lineHeight: 1,
            color: textColor,
            fontWeight: 400,
            flexShrink: 0,
            paddingTop: 2,
          }}
        >
          LIFTLINK
        </span>
      )}
    </div>
  );
};

export default Logo;
