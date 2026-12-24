import { useMemo, type ReactNode } from 'react';

interface SnowSceneProps {
  children: ReactNode;
  variant?: 'default' | 'picnic';
}

export function SnowScene({
  children,
  variant = 'default',
}: SnowSceneProps) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const size = 2.5 + ((i * 7) % 6) * 0.7;
        const left = (i * 19.7) % 100;
        const duration = 7 + ((i * 13) % 9);
        const delay = -((i * 3.1) % 12);
        const drift = ((i % 5) - 2) * 14;
        const opacity = 0.35 + ((i * 11) % 6) * 0.1;
        return { id: i, size, left, duration, delay, drift, opacity };
      }),
    [],
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        top: 3 + ((i * 17) % 44),
        left: 4 + ((i * 23) % 92),
        size: 2 + (i % 3) * 1.4,
        delay: (i * 0.45) % 4,
      })),
    [],
  );

  return (
    <div
      className={`snow-scene ${variant === 'picnic' ? 'is-picnic' : ''}`}
    >
      {/* Decorative snow speckles */}
      <div className="sparkle-layer" aria-hidden="true">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="snow-sparkle"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Falling snow particles */}
      <div className="snowfall-layer" aria-hidden="true">
        {flakes.map((f) => (
          <span
            key={f.id}
            className="snowflake"
            style={
              {
                left: `${f.left}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                '--drift': `${f.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Frosted pine trees on left & right + snowy hill base */}
      <div className="scenery-layer" aria-hidden="true">
        <FrostedTreeSvg className="bg-tree bg-tree-left-lg" />
        <FrostedTreeSvg className="bg-tree bg-tree-left-sm" />
        <FrostedTreeSvg className="bg-tree bg-tree-right-lg" />
        <FrostedTreeSvg className="bg-tree bg-tree-right-sm" />
        <div className="snow-hills">
          <div className="snow-hill snow-hill-back" />
          <div className="snow-hill snow-hill-front" />
        </div>
      </div>

      <div className="scene-content">{children}</div>
    </div>
  );
}

function FrostedTreeSvg({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 120 180"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="52" y="146" width="16" height="30" rx="3" fill="#5e3d35" />
      <path
        d="M60 8 L22 72 L40 68 L14 114 L36 110 L8 152 L112 152 L84 110 L106 114 L80 68 L98 72 Z"
        fill="#b8c4c9"
      />
      <path
        d="M60 12 L28 68 L44 65 L20 109 L40 106 L15 147 L60 147 Z"
        fill="#d9e3e7"
      />
      <path
        d="M60 8 L38 45 Q50 50 60 44 Q70 50 82 45 Z"
        fill="#f6fafc"
      />
      <path
        d="M36 69 L24 91 Q42 97 58 88 Q74 96 95 90 L82 68 Q68 75 60 71 Q49 75 36 69 Z"
        fill="#eef4f7"
        opacity="0.88"
      />
      <path
        d="M22 112 L10 135 Q36 141 62 132 Q86 140 110 135 L96 111 Q78 121 60 115 Q42 121 22 112 Z"
        fill="#f4f8fa"
        opacity="0.82"
      />
    </svg>
  );
}
