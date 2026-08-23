import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Wifi } from 'lucide-react';
import { useOffline } from '@/hooks/useOffline';

export function OfflineNotification() {
  const isOffline = useOffline();
  const [showBackOnline, setShowBackOnline] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (isOffline) {
      setWasOffline(true);
      setShowBackOnline(false);
    } else if (wasOffline && !isOffline) {
      // Show "back online" message briefly
      setShowBackOnline(true);
      const timer = setTimeout(() => {
        setShowBackOnline(false);
        setWasOffline(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOffline, wasOffline]);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 z-50"
        >
          <div className="bg-red-500/90 backdrop-blur-xl border border-red-400/50 rounded-xl p-3 sm:p-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <WifiOff className="w-5 h-5 text-white flex-shrink-0" strokeWidth={2} />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm">
                  You're offline
                </p>
                <p className="text-white/80 text-xs mt-0.5">
                  Some features may be limited
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
      {showBackOnline && !isOffline && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 z-50"
        >
          <div className="bg-green-500/90 backdrop-blur-xl border border-green-400/50 rounded-xl p-3 sm:p-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-white flex-shrink-0" strokeWidth={2} />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm">
                  Back online
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

