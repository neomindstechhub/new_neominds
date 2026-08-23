/**
 * Logger utility - Production-safe logging
 * In production, errors are logged but debug logs are suppressed
 */

const isDevelopment = import.meta.env.DEV;
const isProduction = import.meta.env.PROD;

export const logger = {
  /**
   * Log debug messages (only in development)
   */
  debug: (...args: any[]) => {
    if (isDevelopment) {
      console.log("[DEBUG]", ...args);
    }
  },

  /**
   * Log info messages (only in development)
   */
  info: (...args: any[]) => {
    if (isDevelopment) {
      console.info("[INFO]", ...args);
    }
  },

  /**
   * Log warnings (always logged, but can be sent to error tracking)
   */
  warn: (...args: any[]) => {
    if (isDevelopment || isProduction) {
      console.warn("[WARN]", ...args);
      // TODO: Send to error tracking service in production
    }
  },

  /**
   * Log errors (always logged, should be sent to error tracking)
   */
  error: (...args: any[]) => {
    if (isDevelopment || isProduction) {
      console.error("[ERROR]", ...args);
      // TODO: Send to error tracking service (Sentry) in production
    }
  },
};

