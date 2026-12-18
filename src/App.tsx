import { Suspense } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TransitionProvider } from './components/Curtain';
import { I18nProvider } from './i18n';
import { MusicProvider } from './lib/music';
import CardPage from './pages/CardPage';
import { DetailsPage, InviteLinkPage, PrintPage } from './routes';

function PageFallback() {
  return (
    <div className="wash-a grid min-h-[100dvh] place-items-center bg-ivory text-gold-deep" role="status">
      <span lang="gu" className="font-display text-xl">॥ શ્રી ગણેશાય નમઃ ॥</span>
    </div>
  );
}

const basename = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '/';

export default function App() {
  return (
    <I18nProvider>
      <MusicProvider>
        <BrowserRouter basename={basename}>
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <TransitionProvider>
                <Suspense fallback={<PageFallback />}>
                  <Routes>
                    <Route path="/" element={<CardPage />} />
                    <Route path="/details" element={<DetailsPage />} />
                    <Route path="/print" element={<PrintPage />} />
                    <Route path="/invite-link" element={<InviteLinkPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </TransitionProvider>
            </MotionConfig>
          </LazyMotion>
        </BrowserRouter>
      </MusicProvider>
    </I18nProvider>
  );
}
