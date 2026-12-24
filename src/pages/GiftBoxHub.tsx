import {
  DigicamSvg,
  GingerbreadSvg,
  PeekingSantaSvg,
  PicnicBasketSvg,
  SnowmanSvg,
  WaxEnvelopeSvg,
} from '../components/Illustrations';
import { SnowScene } from '../components/SnowScene';
import { TopBar } from '../components/TopBar';

export type AppRoute = 'landing' | 'hub' | 'digicam' | 'dates' | 'foods' | 'letter';

interface GiftBoxHubProps {
  onSelect: (route: Exclude<AppRoute, 'landing' | 'hub'>) => void;
  onBackToStart: () => void;
}

export function GiftBoxHub({ onSelect, onBackToStart }: GiftBoxHubProps) {
  return (
    <SnowScene>
      <TopBar onBack={onBackToStart} backLabel="Back to wrapped gift" />

      <main className="hub-screen">
        <div className="hub-header">
          <h1 className="script-hero">
            Merry Christmas
            <span className="script-hero-sub">for you, love!</span>
          </h1>
          <p className="hub-hint">pick something inside the box</p>
        </div>

        <div className="open-box-stage">
          {/* Peeking Santa on the right edge */}
          <PeekingSantaSvg />

          {/* Open burgundy gift box tray */}
          <div className="open-box-frame" role="region" aria-label="Things you love">
            <div className="open-box-flap open-box-flap-top" aria-hidden="true" />
            <div className="open-box-inner">
              <div className="box-grid">
                <button
                  type="button"
                  className="box-item-btn item-digicam"
                  onClick={() => onSelect('digicam')}
                  aria-label="Open digicam photos"
                >
                  <span className="box-item-visual">
                    <DigicamSvg />
                  </span>
                </button>

                <button
                  type="button"
                  className="box-item-btn item-dates"
                  onClick={() => onSelect('dates')}
                  aria-label="Open picnic dates"
                >
                  <span className="box-item-visual">
                    <PicnicBasketSvg />
                  </span>
                </button>

                <button
                  type="button"
                  className="box-item-btn item-letter"
                  onClick={() => onSelect('letter')}
                  aria-label="Open Christmas letter"
                >
                  <span className="box-item-visual">
                    <WaxEnvelopeSvg />
                  </span>
                </button>

                <button
                  type="button"
                  className="box-item-btn item-foods"
                  onClick={() => onSelect('foods')}
                  aria-label="Open foods we ate"
                >
                  <span className="box-item-visual">
                    <GingerbreadSvg />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Cute snowman bottom-left */}
          <SnowmanSvg />
        </div>
      </main>
    </SnowScene>
  );
}
