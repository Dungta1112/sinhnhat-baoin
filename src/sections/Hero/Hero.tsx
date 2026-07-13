import { useState } from 'react';
import { EnvelopeScene } from '../../three/EnvelopeScene';
import { useAppStore } from '../../store/useAppStore';

export const Hero = () => {
  const { hasOpenedEnvelope, setHasOpenedEnvelope } = useAppStore();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (hasOpenedEnvelope || isOpening) return;
    setIsOpening(true);
    
    // Simulate animation time before revealing content
    setTimeout(() => {
      setHasOpenedEnvelope(true);
    }, 2800);
  };

  return (
    <section 
      className={`relative w-full h-screen flex flex-col items-center justify-center transition-opacity duration-1000 ${hasOpenedEnvelope ? 'opacity-0 pointer-events-none absolute' : 'opacity-100 z-50 bg-[var(--primary-color)]'}`}
      onClick={handleOpen}
    >
      <div className="absolute inset-0 w-full h-full cursor-pointer">
        <EnvelopeScene isOpened={isOpening} />
      </div>
      
      <div className={`absolute bottom-20 flex flex-col items-center gap-4 transition-all duration-700 ${isOpening ? 'opacity-0 translate-y-10' : 'opacity-100'}`}>
        <p className="text-xl font-serif italic text-gray-600 tracking-wide">
          Nhấn để mở lá thư này...
        </p>
        <div className="w-6 h-6 animate-bounce text-[var(--quaternary-color)]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};
