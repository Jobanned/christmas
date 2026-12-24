import { LETTER_CONTENT, WISH_NOTES } from '../data/memories';
import { GreenBowSvg } from '../components/Illustrations';
import { SnowScene } from '../components/SnowScene';
import { TopBar } from '../components/TopBar';

interface LetterScreenProps {
  onBack: () => void;
}

export function LetterScreen({ onBack }: LetterScreenProps) {
  return (
    <SnowScene>
      <TopBar onBack={onBack} />

      <main className="page-screen letter-screen">
        {/* Framed parchment letter card matching Screenshot 105621 */}
        <article className="letter-frame">
          <div className="letter-bow-holder" aria-hidden="true">
            <GreenBowSvg />
          </div>

          <div className="letter-paper">
            <h1 className="letter-heading">{LETTER_CONTENT.heading}</h1>

            <div className="letter-body">
              {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <footer className="letter-signoff">
              <p className="letter-signoff-line">{LETTER_CONTENT.signOff}</p>
              <p className="letter-signature">{LETTER_CONTENT.signature}</p>
            </footer>
          </div>
        </article>

        {/* "My wishes for you!" heart notes */}
        <section className="wishes-section" aria-label="My wishes for you">
          <h2 className="script-title wishes-title">My wishes for you!</h2>

          <div className="wish-notes-grid">
            {WISH_NOTES.map((wish) => (
              <div
                key={wish.id}
                className={`wish-heart-note ${wish.color === 'forest' ? 'is-forest' : 'is-burgundy'}`}
                style={{ '--note-tilt': `${wish.rotation}deg` } as React.CSSProperties}
              >
                <p>{wish.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </SnowScene>
  );
}
