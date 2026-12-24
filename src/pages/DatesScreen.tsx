import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { DATE_PHOTOS, type MemoryPhoto } from '../data/memories';
import { PicnicBasketSvg } from '../components/Illustrations';
import { PhotoFrame } from '../components/PhotoFrame';
import { PolaroidModal } from '../components/PolaroidModal';
import { SnowScene } from '../components/SnowScene';
import { TopBar } from '../components/TopBar';

interface DatesScreenProps {
  onBack: () => void;
}

export function DatesScreen({ onBack }: DatesScreenProps) {
  const [selected, setSelected] = useState<MemoryPhoto | null>(null);

  return (
    <SnowScene variant="picnic">
      <TopBar onBack={onBack} />

      <main className="page-screen dates-screen">
        <div className="page-header">
          <h1 className="script-title">our picnic dates</h1>
          <p className="page-subtitle">all our favorite adventures this year</p>
        </div>

        {/* Cozy draped fairy-light strand */}
        <div className="fairy-lights" aria-hidden="true">
          <span className="fairy-bulb" />
          <span className="fairy-bulb" />
          <span className="fairy-bulb" />
          <span className="fairy-bulb" />
          <span className="fairy-bulb" />
          <span className="fairy-bulb" />
          <span className="fairy-bulb" />
        </div>

        {/* Red & cream gingham picnic blanket holding all adventure polaroids */}
        <section className="picnic-blanket" aria-label="Adventures on a picnic blanket">
          <div className="picnic-basket-badge" aria-hidden="true">
            <PicnicBasketSvg />
          </div>
          <p className="picnic-intro">
            tap any snapshot on the blanket to zoom in
          </p>

          <div className="polaroid-grid-2col picnic-grid">
            {DATE_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="polaroid-card is-taped"
                style={{ '--card-tilt': `${photo.rotation}deg` } as React.CSSProperties}
                onClick={() => setSelected(selected?.id === photo.id ? null : photo)}
              >
                <span className="washi-tape" aria-hidden="true" />
                <span className="polaroid-card-img-wrap">
                  <PhotoFrame photo={photo} eager />
                </span>
                <span className="polaroid-card-caption">{photo.title}</span>
                {photo.meta && (
                  <span className="polaroid-card-meta">
                    <MapPin size={11} aria-hidden="true" />
                    {photo.meta}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>
      </main>

      <PolaroidModal photo={selected} onClose={() => setSelected(null)} />
    </SnowScene>
  );
}
