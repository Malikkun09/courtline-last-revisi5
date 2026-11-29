import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import LoadingScreen from './components/animations/LoadingScreen';
import SmoothScrollProvider from './components/motion/SmoothScrollProvider';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import { AppReadyProvider } from './context/AppReadyContext';
import { preloadCriticalAssets } from './utils/preloadAssets';
import { resetScrollOnReload } from './utils/scrollHome';

const AdminUpdatesPage = lazy(() => import('./pages/AdminUpdatesPage'));

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [showCurtain, setShowCurtain] = useState(!isAdminRoute);
  const [isAppReady, setIsAppReady] = useState(isAdminRoute);
  const [loadState, setLoadState] = useState({
    percent: isAdminRoute ? 100 : 0,
    done: 0,
    total: 0,
    current: '',
  });

  useEffect(() => {
    resetScrollOnReload();
  }, []);

  // Update document title on client-side route transitions (WCAG 2.4.2)
  useEffect(() => {
    document.title = isAdminRoute
      ? 'Panel Kelola Konten — Courtline Padel Bandung'
      : 'Courtline Padel Bandung — Lapangan Padel Indoor Panoramik di Cimahi';
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) {
      setShowCurtain(false);
      setIsAppReady(true);
      return undefined;
    }

    let cancelled = false;
    preloadCriticalAssets((state) => {
      if (!cancelled) setLoadState(state);
    }).then(() => {
      if (!cancelled) {
        setIsAppReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isAdminRoute]);

  const handleCurtainComplete = useCallback(() => {
    setShowCurtain(false);
    setIsAppReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider disabled={isAdminRoute}>
        <AppReadyProvider ready={isAppReady}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-court-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            Lewati ke konten utama
          </a>

          <LoadingScreen
            visible={showCurtain}
            progress={loadState.percent}
            done={loadState.done}
            total={loadState.total}
            current={loadState.current}
            onComplete={handleCurtainComplete}
          />

          <div className="min-h-screen">
            <Navbar />
            <Suspense
              fallback={
                <div className="flex min-h-[60vh] items-center justify-center bg-ivory-100 pt-24 text-sm text-ink-muted">
                  Memuat halaman...
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/admin" element={<AdminUpdatesPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
            <Footer />
          </div>
        </AppReadyProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
