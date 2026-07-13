import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { storyContent } from '../data/storyContent';
import { Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Balloon = ({ color, delay, left, size, duration, type = 'floating', bottom = 'bottom-0', zIndex = 'z-0' }: { color: string, delay: string, left: string, size: string, duration: string, type?: 'floating' | 'tied', bottom?: string, zIndex?: string }) => (
  <div 
    className={`absolute ${bottom} ${zIndex} pointer-events-none drop-shadow-md ${type === 'floating' ? 'animate-balloon' : 'animate-bob'}`} 
    style={{ 
      left, 
      animationDelay: delay,
      width: size,
      height: `calc(${size} * 1.3)`,
      '--duration': duration
    } as React.CSSProperties}
  >
    {/* Balloon Body */}
    <div 
      className="w-full h-full rounded-[50%] relative shadow-inner"
      style={{ backgroundColor: color }}
    >
      {/* Balloon Tie */}
      <div 
        className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[6px] border-l-transparent border-r-transparent"
        style={{ borderBottomColor: color }}
      ></div>
      {/* String */}
      <div className={`absolute -bottom-24 left-1/2 -translate-x-1/2 w-[1.5px] ${type === 'tied' ? 'h-32' : 'h-16'} bg-gray-300/60`}></div>
    </div>
  </div>
);

export const StoryExperience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterPaperRef = useRef<HTMLDivElement>(null);
  const letterContentRef = useRef<HTMLDivElement>(null);
  const [isOpened, setIsOpened] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    if (!showScroll) return;

    // We create a timeline tied to the scroll of the container
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    const envelopeParts = containerRef.current?.querySelectorAll('.envelope-part') || [];

    // 1. Envelope parts fade out first
    tl.to(envelopeParts, {
      opacity: 0,
      duration: 0.05,
      ease: "power2.out"
    }, 0);

    // 2. Paper grows out (but does not expand horizontally to full screen)
    tl.to(letterPaperRef.current, {
      height: '110vh',
      duration: 0.1,
      ease: "power2.out"
    }, 0);

    // 2. Content scrolls up inside the paper (takes remaining 90% of scroll)
    tl.to(letterContentRef.current, {
      y: () => {
        if (!letterContentRef.current || !letterPaperRef.current) return 0;
        // Calculate how much we need to scroll the content
        const maxScroll = letterContentRef.current.scrollHeight - letterPaperRef.current.clientHeight + 150;
        return -maxScroll;
      },
      duration: 0.9,
      ease: "none"
    });

    // Refresh ScrollTrigger on resize to recalculate heights
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      tl.kill();
    };
  }, [showScroll]);

  const handleOpen = () => {
    if (isOpened) return;
    setIsOpened(true);
    
    // 1. Paper peeks out after the flap starts opening
    setTimeout(() => {
      if (letterPaperRef.current) {
        gsap.to(letterPaperRef.current, {
          height: '80%',
          duration: 0.8,
          ease: "back.out(1.2)"
        });
      }
    }, 500);

    // 2. Wait for animations to finish before enabling scroll
    setTimeout(() => {
      setShowScroll(true);
    }, 1500);
  };

  return (
    <div className={`w-full bg-[var(--primary-color)] relative ${!showScroll ? 'h-screen overflow-hidden' : ''}`} ref={containerRef}>
      
      {/* Scrollable space to drive the animation. */}
      {showScroll && (
        <div className="w-full" style={{ height: '12000px' }}></div>
      )}

      {/* Sticky UI container that stays on screen */}
      <div className="fixed inset-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center">
        
        {/* Decorative Balloons (Background) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
           <Balloon color="#ffb3c6" delay="0s" left="10%" size="60px" duration="14s" />
           <Balloon color="#ff8da6" delay="3s" left="25%" size="45px" duration="18s" />
           <Balloon color="#ffffff" delay="1s" left="45%" size="70px" duration="15s" />
           <Balloon color="#ffc2d1" delay="6s" left="60%" size="50px" duration="16s" />
           <Balloon color="#ffb3c6" delay="2s" left="80%" size="65px" duration="13s" />
           <Balloon color="#ffffff" delay="8s" left="90%" size="40px" duration="19s" />
           <Balloon color="#ff8da6" delay="11s" left="15%" size="55px" duration="15s" />
           <Balloon color="#ffc2d1" delay="14s" left="75%" size="60px" duration="14s" />
        </div>

        {/* The Envelope wrapper */}
        <div 
          className={`relative w-[90vw] md:w-auto md:h-[40vh] aspect-[1.5] max-h-[400px] max-w-[800px] flex flex-col items-center justify-center transition-all duration-1000 ease-in-out ${isOpened ? 'scale-[1.15] md:scale-125 translate-y-4 md:translate-y-8' : 'cursor-pointer hover:scale-[1.02]'}`}
          onClick={handleOpen}
        >
           
           {/* Click hint text */}
           {!isOpened && (
             <div className="absolute -top-16 md:-top-20 left-1/2 -translate-x-1/2 text-pink-400 font-handwriting text-3xl md:text-4xl animate-bounce whitespace-nowrap">
               Nhấn để mở thư nhé...
             </div>
           )}

           {/* Envelope Back */}
           <div className="envelope-part absolute inset-0 bg-[#ffa6be] rounded-b-xl z-10 shadow-inner"></div>
           
           {/* Flap (Animated) */}
           <div 
             className="envelope-part absolute top-0 left-0 w-full h-full origin-top transition-all duration-1000 ease-in-out"
             style={{ 
               backgroundColor: '#ffa6be',
               clipPath: 'polygon(0 0, 50% 55%, 100% 0)',
               transform: isOpened ? 'rotateX(180deg)' : 'rotateX(0deg)',
               zIndex: 15,
               backfaceVisibility: 'hidden'
             }}
           >
             {/* Heart Seal */}
             <div className={`absolute top-[30%] left-1/2 -translate-x-1/2 text-[#ff5c8a] transition-opacity duration-300 ${isOpened ? 'opacity-0' : 'opacity-100'}`}>
                <Heart fill="currentColor" size={48} className="animate-pulse drop-shadow-md w-10 h-10 md:w-12 md:h-12" />
             </div>
           </div>

           {/* The Paper */}
           <div 
             ref={letterPaperRef}
             className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[94%] bg-[#fffdf8] rounded-t-xl z-20 overflow-hidden shadow-[0_-10px_30px_rgba(0,0,0,0.15)] border border-pink-100"
             style={{ height: '0px' }} // Animates from 0 to 130vh
           >
              <div ref={letterContentRef} className="absolute top-0 left-0 w-full p-4 md:p-12 flex flex-col items-center gap-12 md:gap-24 pt-12 md:pt-16">
                 
                 <div className={`w-full text-center text-gray-400 font-sans text-xs md:text-sm animate-bounce mb-2 md:mb-4 transition-opacity duration-1000 ${showScroll ? 'opacity-100' : 'opacity-0'}`}>
                    Vuốt xuống để đọc tiếp nhé &darr;
                 </div>

                 {/* Story Content Segments */}
                 {storyContent.map((segment) => (
                   <div key={segment.id} className="w-full max-w-3xl mx-auto flex flex-col items-center gap-4 md:gap-8 text-center px-2 md:px-8">
                     {segment.content && (
                       <p className="text-2xl md:text-5xl font-handwriting text-[#ff5c8a] leading-relaxed drop-shadow-sm">
                         {segment.content}
                       </p>
                     )}
                     
                     {segment.imageUrl && (
                       <div className="w-full max-w-[260px] md:max-w-md rounded-lg overflow-hidden shadow-xl border-[6px] md:border-8 border-white transform rotate-[-2deg] hover:rotate-1 transition-transform duration-300">
                         <img 
                           src={segment.imageUrl} 
                           alt="Memory" 
                           className="w-full h-auto object-cover"
                         />
                       </div>
                     )}
                   </div>
                 ))}
                 
                 <div className="w-full pb-32 flex flex-col items-center gap-3 md:gap-4 mt-4 md:mt-8">
                    <Heart fill="#ff5c8a" className="text-[#ff5c8a] animate-pulse w-10 h-10 md:w-12 md:h-12" />
                    <p className="text-xl md:text-2xl font-sans text-pink-400 font-medium">Hết thư rồi nhé!</p>
                 </div>

              </div>
           </div>

           {/* Envelope Front */}
           <div 
             className="envelope-part absolute inset-0 bg-[#ff8da6] rounded-b-xl z-30 drop-shadow-2xl" 
             style={{ clipPath: 'polygon(0 0, 50% 45%, 100% 0, 100% 100%, 0 100%)' }}
           >
              <div className="absolute inset-0 border-t border-white/20"></div>
           </div>

        </div>

        {/* Decorative Clouds */}
        <div className="absolute bottom-0 left-0 w-full z-40 pointer-events-none translate-y-2 md:translate-y-4">
          
          {/* Back Cloud */}
          <svg viewBox="0 0 1440 320" className="w-full h-auto drop-shadow-lg scale-110 md:scale-100 origin-bottom opacity-95">
            <path fill="#ffb3c6" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,202.7C960,181,1056,139,1152,138.7C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>

          {/* Tied Balloons (Midground between clouds) */}
          <Balloon type="tied" color="#ff8da6" delay="0s" left="10%" size="70px" duration="5s" bottom="bottom-[10vh]" zIndex="z-10" />
          <Balloon type="tied" color="#ffffff" delay="1s" left="22%" size="50px" duration="4s" bottom="bottom-[6vh]" zIndex="z-10" />
          <Balloon type="tied" color="#ffc2d1" delay="2s" left="78%" size="65px" duration="4.5s" bottom="bottom-[8vh]" zIndex="z-10" />
          <Balloon type="tied" color="#ffb3c6" delay="0.5s" left="88%" size="80px" duration="6s" bottom="bottom-[12vh]" zIndex="z-10" />
          <Balloon type="tied" color="#ffffff" delay="1.5s" left="45%" size="55px" duration="5.5s" bottom="bottom-[5vh]" zIndex="z-10" />

          {/* Front Cloud */}
          <svg viewBox="0 0 1440 320" className="w-full h-auto absolute bottom-0 left-0 drop-shadow-xl translate-y-4 md:translate-y-6 scale-110 md:scale-100 origin-bottom opacity-95">
            <path fill="#ff8da6" fillOpacity="1" d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,197.3C960,213,1056,203,1152,181.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>

      </div>

    </div>
  );
};
