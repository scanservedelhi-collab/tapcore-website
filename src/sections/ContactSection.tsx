import { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import ContactFormModal from '../components/ContactFormModal';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { y: '8vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        paragraphRef.current,
        { y: '6vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 50%',
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        ctaRef.current,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 50%',
            scrub: 0.4,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <ContactFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center z-[60] py-[15vh]"
        style={{
          background: 'linear-gradient(180deg, rgba(10, 22, 40, 0.98) 0%, rgba(5, 10, 20, 0.99) 100%)',
        }}
      >
<div className="absolute inset-0 flex flex-col items-center justify-center px-[3vw] sm:px-[6vw]">
        {/* Top Left Headline */}
        <h2
          ref={headlineRef}
          className="absolute left-[3vw] sm:left-[6vw] top-[15vh] sm:top-[18vh] font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase leading-none tracking-tight max-w-[90vw] sm:max-w-[40vw]"
          style={{ color: 'rgba(255, 255, 255, 0.95)' }}
        >
          Ready when you are.
        </h2>

        {/* Top Right Paragraph */}
        <p
          ref={paragraphRef}
          className="absolute right-[3vw] sm:right-[6vw] top-[20vh] sm:top-[20vh] w-[70vw] sm:w-[30vw] max-w-[360px] text-right text-xs sm:text-sm md:text-base leading-relaxed"
            style={{ color: 'rgba(255, 255, 255, 0.6)' }}
          >
            Tell us what you're building. We'll respond within 24 hours.
          </p>

          {/* Center CTA Block */}
          <div
            ref={ctaRef}
            className="text-center"
          >
          <button 
              onClick={() => setIsModalOpen(true)}
              className="text-sm sm:text-lg px-6 sm:px-10 py-3 sm:py-5 flex items-center gap-2 sm:gap-3 mx-auto mb-6 sm:mb-8 rounded-full transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #00d4ff 0%, #0096ff 50%, #0066cc 100%)',
                boxShadow: '0 8px 30px rgba(0, 150, 255, 0.4)',
                color: 'white',
                fontWeight: 500,
              }}
            >
              Start a project
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div 
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center sm:text-left"
              style={{ color: 'rgba(255, 255, 255, 0.5)' }}
            >
              <a
                href="mailto:accounts@tapcoremedia.com"
                className="flex items-center gap-2 transition-colors hover:text-cyan-400"
              >
                <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">accounts@tapcoremedia.com</span>
              </a>
              <a
                href="https://wa.me/919625898987?text=Hi%20Tapcore%2C%20I%20want%20to%20start%20a%20project"
                className="flex items-center gap-2 transition-colors hover:text-cyan-400"
              >
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">+91 - 9625898987</span>
              </a>
              <a
                href = "https://maps.app.goo.gl/vTeTmuoNdL2QuV4M7"
                className="flex items-center gap-2 transition-colors hover:text-cyan-400"
              >
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm">DLF Cybercity, Gurugram, India</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}