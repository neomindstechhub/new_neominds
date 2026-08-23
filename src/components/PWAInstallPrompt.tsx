import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Smartphone, Sparkles } from 'lucide-react';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useState, useEffect } from 'react';
import { safeLocalStorage } from '@/utils/safeStorage';

export function PWAInstallPrompt() {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Check if user has dismissed the prompt before (persist for 7 days)
    const dismissedBefore = safeLocalStorage.getItem('pwa-install-dismissed');
    const dismissedTime = dismissedBefore ? parseInt(dismissedBefore, 10) : null;
    const now = Date.now();
    const sevenDays = 7 * 24 * 60 * 60 * 1000;

    if (dismissedTime && (now - dismissedTime < sevenDays)) {
      setDismissed(true);
      return;
    } else if (dismissedTime) {
      // Clear old dismissal
      safeLocalStorage.removeItem('pwa-install-dismissed');
    }

    if (isInstallable && !isInstalled) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isInstallable, isInstalled, dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setShowPrompt(false);
    safeLocalStorage.setItem('pwa-install-dismissed', Date.now().toString());
  };

  const handleInstall = async () => {
    const success = await install();
    if (success) {
      setShowPrompt(false);
    }
  };

  // Check if iOS (show different instructions)
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);

  if (isInstalled || dismissed || !showPrompt) {
    return null;
  }

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-96"
        >
          <div className="relative bg-gradient-to-br from-[#FF6B35] via-[#FF8C42] to-[#FFA500] rounded-2xl shadow-2xl p-6 border border-white/20 backdrop-blur-sm">
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              aria-label="Dismiss install prompt"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Content */}
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-lg mb-1">
                  Install NeoMinds TechHub
                </h3>
                <p className="text-white/90 text-sm mb-4 leading-relaxed">
                  {isIOS
                    ? 'Add to your home screen for quick access and a better experience!'
                    : isAndroid
                    ? 'Install our app for faster access and offline capabilities!'
                    : 'Install our app for a better experience with offline support!'}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {!isIOS && (
                    <>
                      <button
                        onClick={handleInstall}
                        disabled={!isInstallable}
                        className={`flex-1 flex items-center justify-center gap-2 font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-lg ${
                          isInstallable
                            ? 'bg-white text-[#FF6B35] hover:bg-white/90 cursor-pointer'
                            : 'bg-white/20 text-white/60 cursor-not-allowed'
                        }`}
                        title={!isInstallable ? 'Install prompt not available. Check browser console for details.' : 'Install the app'}
                      >
                        <Download className="w-4 h-4" />
                        {isInstallable ? 'Install Now' : 'Install (Check Browser)'}
                      </button>
                      <button
                        onClick={handleDismiss}
                        className="px-4 py-2.5 bg-white/20 text-white font-semibold rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
                        aria-label="Dismiss"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  {isIOS && (
                    <button
                      onClick={handleDismiss}
                      className="flex-1 flex items-center justify-center gap-2 bg-white/20 text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
                    >
                      <Smartphone className="w-4 h-4" />
                      Got it
                    </button>
                  )}
                </div>

                {/* iOS Instructions */}
                {isIOS && (
                  <div className="mt-3 pt-3 border-t border-white/20">
                    <p className="text-white/80 text-xs">
                      <strong>How to install:</strong> Tap the Share button{' '}
                      <span className="inline-block">📤</span> then select "Add to Home Screen"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

