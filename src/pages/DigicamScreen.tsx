import { useState } from 'react';
import { DIGICAM_PHOTOS, type MemoryPhoto } from '../data/memories';
import { ChristmasTreeSvg } from '../components/Illustrations';
import { PhotoFrame } from '../components/PhotoFrame';
import { PolaroidModal } from '../components/PolaroidModal';
import { SnowScene } from '../components/SnowScene';
import { TopBar } from '../components/TopBar';

interface DigicamScreenProps {
  onBack: () => void;
}

/**
 * 10 balanced ornament anchor coordinates (1 + 2 + 3 + 4 pyramid)
 * matching the 360x450 Christmas tree SVG tiers.
 */
const ORNAMENT_POSITIONS = [
  { left: '50%', top: '21%', tilt: -4 },
  { left: '38%', top: '37%', tilt: 5 },
  { left: '63%', top: '39%', tilt: -6 },
  { left: '29%', top: '56%', tilt: -5 },
  { left: '50%', top: '54%', tilt: 4 },
  { left: '71%', top: '57%', tilt: 6 },
  { left: '21%', top: '76%', tilt: -6 },
  { left: '40%', top: '74%', tilt: 5 },
  { left: '60%', top: '77%', tilt: -4 },
  { left: '79%', top: '73%', tilt: 6 },
];

export function DigicamScreen({ onBack }: DigicamScreenProps) {
  const [selected, setSelected] = useState<MemoryPhoto | null>(null);

  return (
    <SnowScene>
      <TopBar onBack={onBack} />

      <main className="page-screen digicam-screen">
        <div className="page-header">
          <h1 className="script-title">a tree full of love!</h1>
        </div>

        {/* Focused Christmas Tree with 10 clickable Polaroid photo ornaments */}
        <section className="tree-stage" aria-label="Christmas tree photo ornaments">
          <ChristmasTreeSvg />

          {DIGICAM_PHOTOS.map((photo, index) => {
            const pos = ORNAMENT_POSITIONS[index] ?? {
              left: '50%',
              top: '50%',
              tilt: 0,
            };
            const isExpanded = selected?.id === photo.id;
            return (
              <button
                key={photo.id}
                type="button"
                className={`tree-ornament ${isExpanded ? 'is-selected' : ''}`}
                style={
                  {
                    left: pos.left,
                    top: pos.top,
                    '--orn-tilt': `${pos.tilt}deg`,
                  } as React.CSSProperties
                }
                onClick={() => setSelected(isExpanded ? null : photo)}
                aria-label={`Open ornament photo ${index + 1}`}
              >
                <span className="ornament-cap" aria-hidden="true" />
                <span className="ornament-polaroid-ball">
                  <PhotoFrame photo={photo} compact eager />
                </span>
              </button>
            );
          })}
        </section>
      </main>

      <PolaroidModal
        photo={selected}
        onClose={() => setSelected(null)}
        hideCaption
      />
    </SnowScene>
  );
}
