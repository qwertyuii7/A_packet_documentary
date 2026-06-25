import { useState, useEffect, useCallback } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [direction, setDirection] = useState('down');

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;
    
    setProgress((prev) => {
      if (scrollPercent > prev) setDirection('down');
      else if (scrollPercent < prev) setDirection('up');
      return Math.min(1, Math.max(0, scrollPercent));
    });

    // Calculate current section using actual DOM element positions
    const sections = document.querySelectorAll('.section');
    const viewportCenter = scrollTop + window.innerHeight / 2;
    
    let active = 0;
    sections.forEach((section, i) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (viewportCenter >= top && viewportCenter < bottom) {
        active = i;
      }
    });
    
    setCurrentSection(active);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { progress, currentSection, direction };
}

export function useSectionProgress(sectionIndex, totalSections = 9) {
  const { progress } = useScrollProgress();
  
  const sectionStart = sectionIndex / totalSections;
  const sectionEnd = (sectionIndex + 1) / totalSections;
  const sectionProgress = Math.min(1, Math.max(0, 
    (progress - sectionStart) / (sectionEnd - sectionStart)
  ));

  const isActive = progress >= sectionStart && progress < sectionEnd;
  const isPast = progress >= sectionEnd;

  return { sectionProgress, isActive, isPast };
}
