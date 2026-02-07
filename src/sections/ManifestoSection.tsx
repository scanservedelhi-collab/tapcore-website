import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'top top',
          scrub: 0.6,
        },
      });

      // Section scrolls up from bottom
      scrollTl.fromTo(
        contentWrapperRef.current,
        { y: '30vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // Background word
      scrollTl.fromTo(
        bgWordRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 0.1, ease: 'power2.out' },
        0.1
      );

      // Headline words
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: '8vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
          0.2
        );
      }

      //chatgpt

      // Paragraph
      scrollTl.fromTo(
        paragraphRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.4
      );

      // CTA buttons
      scrollTl.fromTo(
        ctaRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.5
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center z-20"
      style={{
        background: 'linear-gradient(180deg, rgba(10, 22, 40, 0) 0%, rgba(5, 16, 32, 0.98) 100%)',
        //backdropFilter: 'blur(10px)',
      }}
    >
      <div ref={contentWrapperRef} className="relative w-full h-full flex items-center justify-center py-[15vh]">
        {/* Background outlined word */}
        <div
          ref={bgWordRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ willChange: 'transform, opacity' }}
        >
          <span 
            className="font-display text-[25vw] font-black uppercase select-none"
            style={{
              WebkitTextStroke: '1px rgba(0, 150, 255, 0.15)',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ATTENTION
          </span>
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center px-[6vw] translate-y-[-6vh]">
          <h2
            ref={headlineRef}
            className="font-display text-[8vw] md:text-[6vw] font-black uppercase leading-[0.95] tracking-tight"
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            <span className="word inline-block">We</span>{' '}
            <span className="word inline-block">don't</span>{' '}
            <span className="word inline-block">just</span>
            <br />
            <span className="word inline-block">make</span>{' '}
            <span 
              className="word inline-block"
              style={{
                background: 'linear-gradient(135deg, #00d4ff 0%, #0096ff 50%, #0066cc 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ads.
            </span>
          </h2>
        </div>

        {/* Bottom left paragraph */}
        <div className="absolute left-[6vw] bottom-[6vh] w-[34vw] max-w-[420px]">
          <p
            ref={paragraphRef}
            className="text-sm md:text-base leading-relaxed"
            style={{ color: 'rgba(255, 255, 255, 0.6)' }}
          >
            We build the systems, stories, and signals that turn brands into daily habits.
          </p>
        </div>

        {/* Bottom right CTAs */}
        <div
          ref={ctaRef}
          className="absolute right-[6vw] bottom-[6vh] flex items-center gap-4"
        >
          <button className="btn-primary flex items-center gap-2">
            See our work
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Users className="w-4 h-4" />
            Meet the team
          </button>
        </div>
      </div>
    </section>
  );
}