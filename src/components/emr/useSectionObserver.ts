import { useEffect, useState } from 'react';

interface UseSectionObserverOptions {
  onSectionChange?: (sectionId: string) => void;
  rootMargin?: string;
}

export function useSectionObserver(
  sectionIds: string[],
  options: UseSectionObserverOptions = {}
) {
  const [activeSection, setActiveSection] = useState<string>('');
  const { onSectionChange, rootMargin = '-100px 0px -80% 0px' } = options;

  useEffect(() => {
    const observers = new Map<string, IntersectionObserver>();

    sectionIds.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(sectionId);
              onSectionChange?.(sectionId);
            }
          });
        },
        {
          rootMargin,
          threshold: 0.1,
        }
      );

      observer.observe(element);
      observers.set(sectionId, observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds, onSectionChange, rootMargin]);

  return activeSection;
}
