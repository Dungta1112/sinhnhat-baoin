import React from 'react';
import { storyContent } from '../../data/storyContent';
import { StorySegment } from '../../components/StorySegment';

export const Letter: React.FC = () => {
  // Filter out the wishes, we'll put them in the Ending
  const letterSegments = storyContent.filter(segment => !segment.id.startsWith('wish'));

  return (
    <div className="w-full py-20 flex flex-col items-center">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-10">
        {letterSegments.map((segment, index) => (
          <StorySegment 
            key={segment.id} 
            segment={segment} 
            index={index} 
          />
        ))}
      </div>
    </div>
  );
};
