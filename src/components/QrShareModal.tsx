import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, X } from 'lucide-react';

interface QrShareModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrShareModal({ open, onClose }: QrShareModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [url, setUrl] = useState(() =>
    typeof window !== 'undefined' ? window.location.href.split('#')[0] : 'https://example.com',
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="qr-dialog"
      aria-labelledby="qr-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="qr-card">
        <button
          type="button"
          className="qr-close-btn"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close QR code modal"
          autoFocus
        >
          <X size={18} strokeWidth={2.4} aria-hidden="true" />
        </button>

        <h1 id="qr-dialog-title" className="qr-title">
          Scan Me, Love
        </h1>
        <p className="qr-subtitle">
          Print this QR code on your card — scanning it opens the shaking gift!
        </p>

        <div className="qr-frame">
          <QRCodeSVG
            value={url.trim() || 'https://example.com'}
            size={188}
            fgColor="#6f1018"
            bgColor="#fffaf7"
            level="M"
          />
        </div>

        <label className="qr-url-label" htmlFor="qr-url-input">
          Website link for the QR code
        </label>
        <div className="qr-url-row">
          <input
            id="qr-url-input"
            type="url"
            className="qr-url-input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://your-deployed-link.com"
          />
          <button
            type="button"
            className="qr-copy-btn"
            onClick={handleCopy}
            aria-label="Copy link"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>
    </dialog>
  );
}
