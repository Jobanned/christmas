import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { FOOD_PHOTOS, type MemoryPhoto } from '../data/memories';
import { GingerbreadSvg } from '../components/Illustrations';
import { PhotoFrame } from '../components/PhotoFrame';
import { PolaroidModal } from '../components/PolaroidModal';
import { SnowScene } from '../components/SnowScene';
import { TopBar } from '../components/TopBar';

interface FoodsScreenProps {
  onBack: () => void;
}

export function FoodsScreen({ onBack }: FoodsScreenProps) {
  const [selected, setSelected] = useState<MemoryPhoto | null>(null);

  return (
    <SnowScene>
      <TopBar onBack={onBack} />

      <main className="page-screen foods-screen">
        <div className="page-header">
          <h1 className="script-title">foods we ate!</h1>
          <p className="page-subtitle">every bite was sweeter with you</p>
        </div>

        <section className="menu-scrapbook" aria-label="Foods we enjoyed this year">
          <div className="menu-header-ribbon">
            <Sparkles size={14} aria-hidden="true" />
            <span>2026 Taste Scrapbook</span>
            <Sparkles size={14} aria-hidden="true" />
          </div>

          <div className="foods-mascot" aria-hidden="true">
            <GingerbreadSvg className="foods-ginger-svg" />
          </div>

          <div className="polaroid-grid-2col foods-grid">
            {FOOD_PHOTOS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                className="polaroid-card food-card is-photo-only"
                style={{ '--card-tilt': `${photo.rotation}deg` } as React.CSSProperties}
                onClick={() => setSelected(selected?.id === photo.id ? null : photo)}
                aria-label={`Open food photo ${index + 1}`}
              >
                <span className="polaroid-card-img-wrap">
                  <PhotoFrame photo={photo} eager />
                </span>
              </button>
            ))}
          </div>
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
