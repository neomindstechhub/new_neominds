/**
 * Skip to Main Content Link
 * Accessibility feature for keyboard navigation
 * Only visible when focused (via Tab key)
 */
const SkipToMain = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#FF6B35] focus:text-white focus:rounded-lg focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black transition-all"
    >
      Skip to main content
    </a>
  );
};

export default SkipToMain;

