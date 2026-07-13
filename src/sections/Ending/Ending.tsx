import React, { useRef, useEffect } from 'react';
import { storyContent } from '../../data/storyContent';
import { EndingAtmosphere } from '../../three/EndingAtmosphere';
import { setupEndingAnimations } from '../../animations/endingAnimations';

export const Ending: React.FC = () => {
  const wishSegments = storyContent.filter(segment => segment.id.startsWith('wish'));
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && contentRef.current) {
      setupEndingAnimations(containerRef.current, contentRef.current);
    }
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen flex flex-col items-center justify-center bg-[var(--primary-color)] overflow-hidden">
      
      <EndingAtmosphere />

      <div ref={contentRef} className="relative z-10 max-w-3xl w-full px-6 flex flex-col items-center text-center gap-8 opacity-0">
        
        <div className="w-16 h-16 mb-4 text-[var(--quaternary-color)]">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        </div>

        {wishSegments.map((segment) => (
          <p key={segment.id} className="text-3xl md:text-5xl font-serif text-gray-800 leading-tight">
            {segment.content}
          </p>
        ))}

        <p className="mt-12 text-lg text-gray-500 font-serif italic">
          Cảm ơn vì đã luôn ở đó.
        </p>

      </div>
    </section>
  );
};
