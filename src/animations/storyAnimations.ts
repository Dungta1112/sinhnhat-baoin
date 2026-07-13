import gsap from 'gsap';

export const setupStoryAnimations = (
  container: HTMLElement,
  textElement: HTMLElement | null,
  imageElement: HTMLElement | null
) => {
  // Main container fade in
  gsap.to(container, {
    scrollTrigger: {
      trigger: container,
      start: "top 85%", // Starts animating when top of container hits 85% of viewport
      end: "top 50%",
      scrub: 1, // Smooth scrubbing
    },
    opacity: 1,
    ease: "none"
  });

  // Text slide up and fade
  if (textElement) {
    gsap.fromTo(textElement,
      { y: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          end: "top 40%",
          scrub: 1.5,
        },
        y: 0,
        opacity: 1,
        ease: "power2.out"
      }
    );
  }

  // Image zoom out and fade
  if (imageElement) {
    gsap.fromTo(imageElement,
      { scale: 1.2, opacity: 0 },
      {
        scrollTrigger: {
          trigger: container,
          start: "top 75%",
          end: "top 35%",
          scrub: 1.5,
        },
        scale: 1,
        opacity: 1,
        ease: "power2.out"
      }
    );
  }
};
