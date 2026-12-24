import { useMemo, useState } from 'react';

interface LandingScreenProps {
  onOpenGift: () => void;
}

export function LandingScreen({ onOpenGift }: LandingScreenProps) {
  const [opening, setOpening] = useState(false);

  const flakes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: (i * 21.3) % 100,
        size: 2.2 + (i % 5) * 0.75,
        duration: 8 + ((i * 11) % 8),
        delay: -((i * 2.9) % 12),
        drift: ((i % 5) - 2) * 12,
        opacity: 0.28 + (i % 5) * 0.1,
      })),
    [],
  );

  const handleTap = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpenGift();
    }, 460);
  };

  return (
    <main className={`landing-screen ${opening ? 'is-exiting' : ''}`}>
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

      <div className="landing-inner">
        <h1 className="landing-greeting">hi, love!</h1>

        <button
          type="button"
          className={`gift-trigger-btn ${opening ? 'is-bursting' : ''}`}
          onClick={handleTap}
          aria-label="Tap the shaking gift box to continue"
        >
          <img
            src="/images/gift-box.png"
            alt=""
            className={`gift-photo ${opening ? 'is-opening' : ''}`}
            draggable={false}
          />
        </button>

        <p className="landing-prompt">tap the gift to continue</p>
      </div>
    </main>
  );
}
