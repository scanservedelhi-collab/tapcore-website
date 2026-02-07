import { useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background entrance
      tl.fromTo(
        backgroundRef.current,
        { scale: 1.05, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4 }
      );

      // Window frame entrance
      tl.fromTo(
        windowRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2 },
        '-=1.0'
      );

      // Logo entrance
      tl.fromTo(
        logoRef.current,
        { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1 },
        '-=0.6'
      );

      // Tagline
      tl.fromTo(
        taglineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      );

      // Bottom content
      tl.fromTo(
        [bottomLeftRef.current, bottomRightRef.current],
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        '-=0.3'
      );

      // Hairline
      tl.fromTo(
        hairlineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8 },
        '-=0.4'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven animation - content fades but background stays
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(windowRef.current, { scale: 1, opacity: 1 });
            gsap.set(logoRef.current, { y: 0, opacity: 1, scale: 1 });
            gsap.set(taglineRef.current, { y: 0, opacity: 1 });
            gsap.set([bottomLeftRef.current, bottomRightRef.current], { y: 0, opacity: 1 });
            gsap.set(hairlineRef.current, { scaleX: 1, opacity: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold position
      // SETTLE (30-70%): Static
      // EXIT (70-100%): Content fades out, background stays fixed

      // Window frame fades and scales slightly
      scrollTl.fromTo(
        windowRef.current,
        { scale: 1, opacity: 1 },
        { scale: 3.3, opacity: 1, ease: 'power2.in' },
        0.5
      );

      // Logo exits
      scrollTl.fromTo(
        headingRef.current,
        { y: 0, opacity: 1, scale: 1 },
        { y: '-15vh', opacity: 0, scale: 0.9, ease: 'power2.in' },
        0.5
      );

      // Tagline exits
      scrollTl.fromTo(
        taglineRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.55
      );

      // Bottom content exits
      scrollTl.fromTo(
        [bottomLeftRef.current, bottomRightRef.current],
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in', stagger: 0.02 },
        0.6
      );

      // Hairline exits
      scrollTl.fromTo(
        hairlineRef.current,
        { scaleX: 1, opacity: 1 },
        { scaleX: 0, opacity: 0, ease: 'power2.in' },
        0.65
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex items-center justify-center z-10 overflow-hidden"
    > 
      {/* Fixed Background Layer - City Image */}
      {/*
      <div
        ref={backgroundRef}
        className="fixed inset-0 w-full h-full"
        style={{ 
          willChange: 'transform, opacity',
          zIndex: -1,
        }}
      >
        <img
          src="/hero_city.png"
          alt="City skyline"
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(0.9) contrast(1.05)' }}
          />
      </div>
      */}

      {/* Window Frame Layer */}
      <div
        ref={windowRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ willChange: 'transform, opacity' }}
      >
        <img
          src="/hero_window.png"
          alt="Window frame"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Layer */}
      <div 
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-10"
      >
        {/* Logo */}
        <p
          ref={headingRef}
          className="mt-0 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight sm:tracking-wide px-4 sm:px-0"
          style={{ 
            color: 'rgba(255, 255, 255, 1)',
            textShadow: '0 4px 30px rgba(0, 150, 255, 0.6)',
            willChange: 'transform, opacity',
          }}
        >
          WE DON'T ADVERTISE
        </p>
        
        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-4 sm:mt-6 text-sm sm:text-lg md:text-2xl font-light tracking-widest uppercase px-4 sm:px-0"
          style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            textShadow: '0 2px 20px rgba(0, 150, 255, 0.5)',
            willChange: 'transform, opacity',
          }}
        >
          We craft attention
        </p>
      </div>

      {/* Bottom Left Copy */}
      <div
        ref={bottomLeftRef}
        className="absolute left-[3vw] sm:left-[6vw] bottom-[8vh] sm:bottom-[10vh] w-[50vw] sm:w-[26vw] max-w-[320px] z-10"
      >
        <p 
          className="text-xs sm:text-sm md:text-base leading-relaxed"
          style={{ color: 'rgba(255, 255, 255, 0.8)' }}
        >
          Creative campaigns for brands that move fast.
        </p>
      </div>

      {/* Bottom Right Micro CTA */}
      <div
        ref={bottomRightRef}
        className="absolute right-[3vw] sm:right-[6vw] bottom-[8vh] sm:bottom-[10vh] z-10"
      >
        <span 
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Scroll to explore
        </span>
      </div>

      {/* Hairline Divider */}
      <div
        ref={hairlineRef}
        className="absolute left-[3vw] sm:left-[6vw] right-[3vw] sm:right-[6vw] bottom-[16vh] sm:bottom-[18vh] origin-center z-10"
        style={{ 
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(0, 150, 255, 0.4), transparent)',
        }}
      />
    </section>
  );
}