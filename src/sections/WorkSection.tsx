import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { id: 1, name: 'Amazon', logo: '/clients/amazon.png' },
  { id: 2, name: 'Crypto.com', logo: '/clients/crypto.com.png' },
  { id: 3, name: 'Flipkart', logo: '/clients/flipkart.png' },
  { id: 4, name: 'Lazada', logo: '/clients/lazada.png' },
  { id: 5, name: 'Tokopedia', logo: '/clients/tokopedia.png' },
];

const publishers = [
  { id: 1, name: 'OPPO', logo: '/publishers/oppo.png' },
  { id: 2, name: 'Samsung', logo: '/publishers/samsung.png' },
  { id: 3, name: 'ShareIt', logo: '/publishers/shareit.png' },
  { id: 4, name: 'Taboola', logo: '/publishers/taboola.png' },
  { id: 5, name: 'Truecaller', logo: '/publishers/truecaller.png' },
  { id: 6, name: 'Unity Ads', logo: '/publishers/unityads.png' },
  { id: 7, name: 'Vivo', logo: '/publishers/vivo.svg.png' },
];

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const clientsHeadingRef = useRef<HTMLHeadingElement>(null);
  const publishersHeadingRef = useRef<HTMLHeadingElement>(null);
  const clientsContainerRef = useRef<HTMLDivElement>(null);
  const publishersContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Clients heading animation
      gsap.fromTo(
        clientsHeadingRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 0.4,
          },
        }
      );

      // Publishers heading animation
      gsap.fromTo(
        publishersHeadingRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: publishersHeadingRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.4,
          },
        }
      );

      // Clients container animation
      gsap.fromTo(
        clientsContainerRef.current,
        { y: '10vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: clientsContainerRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.4,
          },
        }
      );

      // Publishers container animation
      gsap.fromTo(
        publishersContainerRef.current,
        { y: '10vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: publishersContainerRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.4,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-[10vh] z-40"
      style={{
        background: 'linear-gradient(180deg, rgba(10, 22, 40, 0.95) 0%, rgba(5, 16, 32, 0.98) 100%)',
      }}
    >
      {/* Clients Section */}
      <div>
        <h2
          ref={clientsHeadingRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-[6vh] px-[3vw] sm:px-[6vw]"
          style={{ color: 'rgba(255, 255, 255, 0.95)' }}
        >
          Our clients
        </h2>

        {/* Clients Logos Container */}
        <div
          ref={clientsContainerRef}
          className="flex justify-center items-center gap-[2vw] sm:gap-[3vw] md:gap-[4vw] px-[3vw] sm:px-[6vw] mb-[10vh] flex-wrap"
        >
          {clients.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-center"
              style={{ height: '100px' }}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-full max-w-[150px] object-contain transition-all duration-300"
                style={{ 
                  opacity: 0.7,
                  filter: 'grayscale(100%) brightness(1.2) invert(1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                  e.currentTarget.style.filter = 'grayscale(0%) brightness(1.2) invert(1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.7';
                  e.currentTarget.style.filter = 'grayscale(100%) brightness(1.2) invert(1)';
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Publishers Section */}
      <div>
        <h2
          ref={publishersHeadingRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-[6vh] px-[3vw] sm:px-[6vw]"
          style={{ color: 'rgba(255, 255, 255, 0.95)' }}
        >
          Our publishers
        </h2>

        {/* Publishers Logos Container */}
        <div
          ref={publishersContainerRef}
          className="flex justify-center items-center gap-[2vw] sm:gap-[3vw] md:gap-[4vw] px-[3vw] sm:px-[6vw] flex-wrap"
        >
          {publishers.map((publisher) => (
            <div
              key={publisher.id}
              className="flex items-center justify-center"
              style={{ height: '100px' }}
            >
              <img
                src={publisher.logo}
                alt={publisher.name}
                className="max-h-full max-w-[150px] object-contain transition-all duration-300"
                style={{ 
                  opacity: 0.7,
                  filter: 'grayscale(100%) brightness(1.2) invert(1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                  e.currentTarget.style.filter = 'grayscale(0%) brightness(1.2) invert(1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.7';
                  e.currentTarget.style.filter = 'grayscale(100%) brightness(1.2) invert(1)';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}