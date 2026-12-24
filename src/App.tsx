import { useEffect, useState } from 'react';
import { LandingScreen } from './pages/LandingScreen';
import { GiftBoxHub, type AppRoute } from './pages/GiftBoxHub';
import { DigicamScreen } from './pages/DigicamScreen';
import { DatesScreen } from './pages/DatesScreen';
import { FoodsScreen } from './pages/FoodsScreen';
import { LetterScreen } from './pages/LetterScreen';

const VALID_ROUTES: AppRoute[] = [
  'landing',
  'hub',
  'digicam',
  'dates',
  'foods',
  'letter',
];

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'landing';
  const hash = window.location.hash.replace('#', '').trim() as AppRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'landing';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getInitialRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: AppRoute) => {
    if (next !== route) {
      window.location.hash = next === 'landing' ? '' : next;
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  switch (route) {
    case 'hub':
      return (
        <GiftBoxHub
          onSelect={(page) => navigate(page)}
          onBackToStart={() => navigate('landing')}
        />
      );
    case 'digicam':
      return <DigicamScreen onBack={() => navigate('hub')} />;
    case 'dates':
      return <DatesScreen onBack={() => navigate('hub')} />;
    case 'foods':
      return <FoodsScreen onBack={() => navigate('hub')} />;
    case 'letter':
      return <LetterScreen onBack={() => navigate('hub')} />;
    case 'landing':
    default:
      return <LandingScreen onOpenGift={() => navigate('hub')} />;
  }
}
