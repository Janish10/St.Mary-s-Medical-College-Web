import { useEffect } from 'react';

/**
 * Observes `.scroll-reveal` and `.reveal-scale` elements within the document,
 * re-scanning automatically on route/key changes or DOM mutations so dynamically
 * mounted views always animate smoothly into view.
 */
export function useScrollReveal(dependencyKey = '') {
  useEffect(() => {
    const selector = '.scroll-reveal, .reveal-scale';

    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll(selector).forEach((el) => el.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -48px 0px',
        threshold: 0.08,
      }
    );

    const observeAll = () => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el) => {
        if (!el.classList.contains('visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
            el.classList.add('visible');
          } else {
            observer.observe(el);
          }
        }
      });
    };

    observeAll();

    // Watch for conditionally rendered tabs/subpages mounting new reveal elements
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [dependencyKey]);
}
