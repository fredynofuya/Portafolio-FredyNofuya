import { useState, useEffect } from 'react';

/**
 * useIntersectionObserver
 * Observes a DOM element and returns whether it is currently visible in the viewport.
 *
 * @param {React.RefObject} ref - Ref attached to the element to observe
 * @param {Object} options - IntersectionObserver options (threshold, rootMargin)
 * @returns {boolean} isVisible - true once the element enters the viewport
 */
function useIntersectionObserver(ref, options = { threshold: 0.1 }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref?.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Once visible, stop observing — no need to re-trigger
        observer.unobserve(element);
      }
    }, options);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);

  return isVisible;
}

export default useIntersectionObserver;
