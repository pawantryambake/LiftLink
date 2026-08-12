import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * Ensures window and scrollable main containers reset scroll position to top (0, 0)
 * whenever the route pathname changes.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Scroll window to top
    window.scrollTo(0, 0);

    // 2. Scroll layout main and overflow containers to top
    const scrollContainers = document.querySelectorAll('main, .overflow-y-auto, #root');
    scrollContainers.forEach((container) => {
      if (container && typeof container.scrollTo === 'function') {
        container.scrollTo(0, 0);
      } else if (container) {
        container.scrollTop = 0;
      }
    });
  }, [pathname]);

  return null;
}
