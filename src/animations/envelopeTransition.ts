import gsap from 'gsap';

export const playEnvelopeOpenAnimation = (
  envelopeElement: HTMLElement,
  letterContentElement: HTMLElement,
  onComplete?: () => void
) => {
  const tl = gsap.timeline({
    onComplete: () => {
      if (onComplete) onComplete();
    }
  });

  // Fade out envelope
  tl.to(envelopeElement, {
    opacity: 0,
    duration: 1.5,
    ease: 'power2.inOut'
  });

  // Fade in main letter content
  tl.fromTo(letterContentElement, 
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' },
    "-=0.5" // Start slightly before envelope fully fades
  );

  return tl;
};
