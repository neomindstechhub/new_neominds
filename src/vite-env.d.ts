/// <reference types="vite/client" />

declare const __APP_BUILD_TS__: string;

// Allow lowercase fetchpriority HTML attribute on img elements
declare namespace React {
  interface ImgHTMLAttributes<T> {
    fetchpriority?: "high" | "low" | "auto";
  }
}
