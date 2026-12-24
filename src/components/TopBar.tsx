import { ArrowLeft } from 'lucide-react';

interface TopBarProps {
  onBack?: () => void;
  backLabel?: string;
  tone?: 'light' | 'dark';
}

export function TopBar({
  onBack,
  backLabel = 'Back to gift box',
  tone = 'light',
}: TopBarProps) {
  return (
    <header className={`top-bar ${tone === 'dark' ? 'is-dark' : ''}`}>
      <div className="top-bar-slot">
        {onBack && (
          <button
            type="button"
            className="glass-icon-btn"
            onClick={onBack}
            aria-label={backLabel}
          >
            <ArrowLeft size={20} strokeWidth={2.2} aria-hidden="true" />
            <span className="btn-label-sm">Box</span>
          </button>
        )}
      </div>
    </header>
  );
}
