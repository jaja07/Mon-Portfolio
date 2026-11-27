import { useSyncExternalStore } from "react";

// Le thème est porté par la classe .dark sur <html> (voir ThemeToggle) ; on suit ses changements.
function subscribeToHtmlClass(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getColorMode = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");

export function useColorMode() {
  return useSyncExternalStore(subscribeToHtmlClass, getColorMode);
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeToReducedMotion, () => window.matchMedia(reducedMotionQuery).matches);
}
