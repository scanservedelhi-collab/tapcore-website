import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Instagram } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 0.4,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative py-8 sm:py-12 z-[70]"
      style={{
        background: 'linear-gradient(180deg, rgba(5, 10, 20, 0.99) 0%, #020408 100%)',
      }}
    >
      <div
        ref={contentRef}
        className="px-[3vw] sm:px-[6vw]"
      >
        {/* Hairline */}
        <div 
          className="mb-6 sm:mb-8" 
          style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0, 150, 255, 0.3), transparent)' }}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          {/* Left - Logo and tagline */}
          <div>
            <img 
              src="/tapcore_logo.png" 
              alt="Tapcore Media"
              className="h-6 sm:h-8 w-auto mb-2"
              style={{ filter: 'drop-shadow(0 2px 10px rgba(0, 150, 255, 0.2))' }}
            />
            <p 
              className="text-xs sm:text-sm"
              style={{ color: 'rgba(255, 255, 255, 0.5)' }}
            >
              We craft attention.
            </p>
          </div>

          {/* Right - Links */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-8">
            <a
              href="#"
              className="text-xs sm:text-sm transition-colors hover:text-cyan-400"
              style={{ color: 'rgba(255, 255, 255, 0.5)' }}
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-xs sm:text-sm transition-colors hover:text-cyan-400"
              style={{ color: 'rgba(255, 255, 255, 0.5)' }}
            >
              Terms
            </a>
            <a
              href="#"
              className="transition-colors hover:text-cyan-400"
              style={{ color: 'rgba(255, 255, 255, 0.5)' }}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="#"
              className="transition-colors hover:text-cyan-400"
              style={{ color: 'rgba(255, 255, 255, 0.5)' }}
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 sm:mt-8 text-center">
          <span 
            className="font-mono text-xs"
            style={{ color: 'rgba(255, 255, 255, 0.3)' }}
          >
            © {new Date().getFullYear()} Tapcore Media. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}