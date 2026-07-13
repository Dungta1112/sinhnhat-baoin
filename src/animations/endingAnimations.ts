import gsap from 'gsap';

export const setupEndingAnimations = (
  container: HTMLElement,
  contentElement: HTMLElement
) => {
  gsap.to(contentElement, {
    scrollTrigger: {
      trigger: container,
      start: "top 60%", // Fade in slowly as it comes into view
      end: "center center",
      scrub: 2,
    },
    opacity: 1,
    y: -30, // Slight upward drift
    ease: "power2.out"
  });
};
