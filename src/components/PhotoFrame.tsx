import { useState } from 'react';
import { Camera, Heart, MapPin, Utensils } from 'lucide-react';
import type { MemoryPhoto } from '../data/memories';

interface PhotoFrameProps {
  photo: MemoryPhoto;
  compact?: boolean;
  eager?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<MemoryPhoto['placeholderTone'], string> = {
  rose: 'tone-rose',
  pine: 'tone-pine',
  cream: 'tone-cream',
  cocoa: 'tone-cocoa',
  berry: 'tone-berry',
  gold: 'tone-gold',
};

export function PhotoFrame({
  photo,
  compact = false,
  eager = false,
  className = '',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (photo.src && !failed) {
    return (
      <img
        src={photo.src}
        alt={photo.title}
        className={`photo-img ${className}`}
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
      />
    );
  }

  const Icon =
    photo.category === 'digicam'
      ? Camera
      : photo.category === 'dates'
        ? MapPin
        : photo.category === 'foods'
          ? Utensils
          : Heart;

  return (
    <div
      className={`photo-placeholder ${TONE_CLASSES[photo.placeholderTone]} ${compact ? 'is-compact' : ''} ${className}`}
      aria-label={`${photo.slotLabel}: ${photo.title}`}
    >
      <Icon className="placeholder-icon" aria-hidden="true" />
      {!compact && (
        <div className="placeholder-copy">
          <span className="placeholder-slot">{photo.slotLabel}</span>
          <span className="placeholder-hint">Add photo</span>
        </div>
      )}
    </div>
  );
}
