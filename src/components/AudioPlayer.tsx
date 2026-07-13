import { useEffect, useRef, useState } from 'react';
import { Music, Music4 } from 'lucide-react';

export const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    const handleInteraction = () => {
      if (!isAudioPlaying && audioRef.current) {
        audioRef.current.play().then(() => setIsAudioPlaying(true)).catch(() => {});
      }
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('scroll', handleInteraction);
    };
    
    // Play audio on first user interaction or scroll
    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);
    document.addEventListener('scroll', handleInteraction);
    
    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('scroll', handleInteraction);
    };
  }, [isAudioPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
        setIsAudioPlaying(false);
      } else {
        audioRef.current.play();
        setIsAudioPlaying(true);
      }
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <audio ref={audioRef} loop src="/music/background.mp3" />
      <button 
        onClick={togglePlay}
        className="w-12 h-12 bg-white/70 backdrop-blur-md border border-pink-200 rounded-full flex items-center justify-center text-pink-500 hover:bg-white transition-all shadow-lg"
        aria-label={isAudioPlaying ? "Pause music" : "Play music"}
      >
        {isAudioPlaying ? <Music className="w-5 h-5 animate-pulse" /> : <Music4 className="w-5 h-5" />}
      </button>
    </div>
  );
};
