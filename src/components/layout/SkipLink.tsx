// Keyboard/screen-reader shortcut past the navbar. Hidden with sr-only (not a transform),
// so DaisyUI's btn pop animation can't flash it on page load; it appears only on Tab focus.
const SkipLink = () => (
  <a
    href="#main"
    className="btn btn-primary btn-sm sr-only animate-none focus:not-sr-only focus:fixed focus:px-4 focus:left-4 focus:top-4 focus:z-[100]"
  >
    Skip to content
  </a>
);

export default SkipLink;
