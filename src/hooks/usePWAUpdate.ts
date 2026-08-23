import { useState, useEffect } from 'react';

export function usePWAUpdate() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    // Snapshot whether there was already a controlling SW when the page loaded.
    // controllerchange fires on both first install (null → SW) and real updates
    // (SW → new SW). We only want to notify users on real updates.
    const hadController = !!navigator.serviceWorker.controller;

    const handleServiceWorkerUpdate = () => {
      if (hadController) {
        setUpdateAvailable(true);
      }
    };

    navigator.serviceWorker.addEventListener('controllerchange', handleServiceWorkerUpdate);

    // Check for updates periodically
    const checkForUpdates = async () => {
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration) {
          await registration.update();
        }
      } catch (error) {
        console.error('Error checking for updates:', error);
      }
    };

    // Check for updates every 5 minutes
    const interval = setInterval(checkForUpdates, 5 * 60 * 1000);

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', handleServiceWorkerUpdate);
      clearInterval(interval);
    };
  }, []);

  const update = async () => {
    if (!updateAvailable) return;

    setIsUpdating(true);
    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration && registration.waiting) {
          // Tell the waiting service worker to skip waiting and activate
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          
          // Reload the page after a short delay
          setTimeout(() => {
            window.location.reload();
          }, 500);
        }
      }
    } catch (error) {
      console.error('Error updating PWA:', error);
      setIsUpdating(false);
    }
  };

  return {
    updateAvailable,
    isUpdating,
    update,
  };
}

