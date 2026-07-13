import { useEffect } from 'react';
import { SmoothScroll } from './components/SmoothScroll';
import { initGsap } from './utils/gsapSetup';
import { StoryExperience } from './sections/StoryExperience';
import { AudioPlayer } from './components/AudioPlayer';

function App() {
  useEffect(() => {
    initGsap();
  }, []);

  return (
    <SmoothScroll>
      <main className="w-full text-gray-800 bg-[var(--primary-color)] relative">
        <AudioPlayer />
        <StoryExperience />
      </main>
    </SmoothScroll>
  );
}

export default App;
