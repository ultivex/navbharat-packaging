import { lazy, Suspense, useEffect, useState } from 'react';

const DesktopApp = lazy(() => import('./desktop/DesktopApp'));
const MobileApp = lazy(() => import('./mobile/MobileApp'));

function getInitialView(): 'desktop' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  const params = new URLSearchParams(window.location.search);
  const override = params.get('view');
  if (override === 'mobile') return 'mobile';
  if (override === 'desktop') return 'desktop';
  return window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop';
}

export default function App() {
  const [view, setView] = useState<'desktop' | 'mobile'>(getInitialView);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const override = params.get('view');
    if (override === 'mobile' || override === 'desktop') return;

    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => {
      setView(e.matches ? 'mobile' : 'desktop');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#0D1117] text-slate-200 font-mono text-xs">
          Loading Navbharat Packaging...
        </div>
      }
    >
      {view === 'mobile' ? <MobileApp /> : <DesktopApp />}
    </Suspense>
  );
}
