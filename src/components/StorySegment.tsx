import React, { useRef, useEffect } from 'react';
import type { StorySegment as StorySegmentType } from '../data/storyContent';
import { setupStoryAnimations } from '../animations/storyAnimations';

interface StorySegmentProps {
  segment: StorySegmentType;
  index: number;
}

export const StorySegment: React.FC<StorySegmentProps> = ({ segment, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      setupStoryAnimations(
        containerRef.current,
        textRef.current,
        imageRef.current
      );
    }
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div 
      ref={containerRef}
      className={`w-full min-h-[70vh] flex items-center justify-center py-20 px-4 md:px-20 opacity-0`}
    >
      <div className={`max-w-4xl w-full flex flex-col md:flex-row items-center gap-10 md:gap-20 ${isEven ? '' : 'md:flex-row-reverse'}`}>
        
        <div className="flex-1 w-full">
          {segment.content && (
            <p 
              ref={textRef}
              className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-800 leading-relaxed text-center md:text-left"
            >
              {segment.content}
            </p>
          )}
        </div>

        {segment.imageUrl && (
          <div className="flex-1 w-full max-w-md">
            <div className="relative w-full aspect-[4/5] rounded-lg shadow-xl overflow-hidden transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                ref={imageRef}
                src={segment.imageUrl} 
                alt="Memory" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};
