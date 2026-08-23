import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, X } from 'lucide-react';
import { usePWAUpdate } from '@/hooks/usePWAUpdate';

export function PWAUpdateNotification() {
  const { updateAvailable, isUpdating, update } = usePWAUpdate();
  const [dismissed, setDismissed] = useState(false);

  if (!updateAvailable || dismissed || isUpdating) {
    return null;
  }

  const handleUpdate = () => {
    update();
  };

  const handleDismiss = () => {
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {updateAvailable && !dismissed && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50"
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-2xl">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#FF8C42] flex items-center justify-center">
                <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 text-white animate-spin" strokeWidth={2} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
                  Update Available
                </h3>
                <p className="text-white/70 text-xs sm:text-sm mb-3">
                  A new version of NeoMinds TechHub is available. Update now for the latest features and improvements.
                </p>
                
                <div className="flex gap-2">
                  <button
                    onClick={handleUpdate}
                    className="flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-[#FFD700] to-[#FF8C42] text-white rounded-lg font-medium text-xs sm:text-sm hover:from-[#FF8C42] hover:to-[#FFD700] transition-all shadow-lg"
                  >
                    <RefreshCw className="w-4 h-4" strokeWidth={2} />
                    <span>Update Now</span>
                  </button>
                  <button
                    onClick={handleDismiss}
                    className="px-3 sm:px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    aria-label="Dismiss"
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

