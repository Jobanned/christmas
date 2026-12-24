import { useEffect, useRef } from 'react';
import { Heart, MapPin, Camera, X } from 'lucide-react';
import type { MemoryPhoto } from '../data/memories';
import { PhotoFrame } from './PhotoFrame';

interface PolaroidModalProps {
  photo: MemoryPhoto | null;
  onClose: () => void;
  hideCaption?: boolean;
}

export function PolaroidModal({
  photo,
  onClose,
  hideCaption = false,
}: PolaroidModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (photo && !dialog.open) {
      dialog.showModal();
    } else if (!photo && dialog.open) {
      dialog.close();
    }
  }, [photo]);

  // Safari fallback for closedby="any" light dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="polaroid-dialog"
      aria-labelledby={hideCaption ? undefined : 'polaroid-modal-title'}
      aria-label={hideCaption ? photo?.title ?? 'Expanded polaroid photo' : undefined}
      onClose={handleCloseEvent}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {photo && (
        <div className="polaroid-dialog-inner">
          <button
            type="button"
            className="polaroid-close-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close expanded photo"
            autoFocus
          >
            <X size={20} strokeWidth={2.5} aria-hidden="true" />
          </button>

          {/* Tapping the expanded Polaroid itself returns it to normal state */}
          <button
            type="button"
            className={`polaroid-expanded-card ${hideCaption ? 'is-photo-only' : ''}`}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close expanded photo and return to normal state"
            style={{ '--tilt': `${photo.rotation * 0.45}deg` } as React.CSSProperties}
          >
            <div className="polaroid-tape" aria-hidden="true" />
            <div className="polaroid-expanded-media">
              <PhotoFrame photo={photo} eager />
            </div>

            {!hideCaption && (
              <div className="polaroid-expanded-caption">
                <h1 id="polaroid-modal-title" className="polaroid-expanded-title">
                  {photo.title}
                </h1>
                {photo.caption && (
                  <p className="polaroid-expanded-note">{photo.caption}</p>
                )}

                {(photo.date || photo.meta) && (
                  <div className="polaroid-expanded-meta">
                    {photo.date && <span className="meta-pill">{photo.date}</span>}
                    {photo.meta && (
                      <span className="meta-inline">
                        {photo.category === 'dates' ? (
                          <MapPin size={13} aria-hidden="true" />
                        ) : photo.category === 'digicam' ? (
                          <Camera size={13} aria-hidden="true" />
                        ) : null}
                        {photo.meta}
                      </span>
                    )}
                  </div>
                )}

                {photo.rating && (
                  <div
                    className="food-hearts-row"
                    aria-label={`Rated ${photo.rating} out of 5 hearts`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <Heart
                        key={i}
                        size={14}
                        fill={i < photo.rating! ? '#b31b2c' : 'none'}
                        color="#b31b2c"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                )}

                <span className="tap-to-shrink">tap photo to close</span>
              </div>
            )}
          </button>
        </div>
      )}
    </dialog>
  );
}
