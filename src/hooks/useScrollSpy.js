import { useState, useEffect } from 'react';

/**
 * useScrollSpy
 * Tracks which section is currently in view based on scroll position.
 *
 * @param {string[]} sectionIds - Array of section element IDs to watch
 * @param {number} offset - Pixels from the top of the viewport to trigger activation (default: 80)
 * @returns {string} activeId - The ID of the currently active section
 */
function useScrollSpy(sectionIds = [], offset = 80) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + offset;

      // Find the last section whose top is at or above the adjusted scroll position
      let current = sectionIds[0] || '';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;

        if (element.offsetTop <= scrollY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to set initial active section
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionIds, offset]);

  return activeId;
}

export default useScrollSpy;
