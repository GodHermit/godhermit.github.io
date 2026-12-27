'use client';

import { useEffect, useState } from 'react';
import { sections, type SectionId } from '@/content/profile';

/** The section currently crossing the middle of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState<SectionId>(sections[0]);

  useEffect(() => {
    const crossing = new Set<string>();
    const observer = new IntersectionObserver(
      entries => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) crossing.add(target.id);
          else crossing.delete(target.id);
        }
        // Sheets overlap, and the later one always lies on top.
        const top = sections.filter(id => crossing.has(id)).pop();
        if (top) setActive(top);
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    for (const id of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
