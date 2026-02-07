import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lightbulb, Camera, Share2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'What we are',
    description: 'A pioneering performance marketing agency, specializes in global mobile app campaigns.',
    image: '/services_strategy.jpg',
    icon: Lightbulb,
  },
  {
    id: 2,
    title: 'What we do',
    description: 'Harnessing the power of a global network, we secure 50 million+ installs each month on a worldwide scale.',
    image: '/services_production.jpg',
    icon: Camera,
  },
  {
    id: 3,
    title: 'What we have',
    description: 'With premium traffic, retargeting capabilities complemented by creative solutions, we engage users seamlessly at every stage.',
    image: '/services_media.jpg',
    icon: Share2,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      /* ------------------------------
         INITIAL CARD STATES
      ------------------------------ */
      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        gsap.set(card, {
          rotationX: index === 0 ? 0 : -90,
          opacity: index === 0 ? 1 : 0,
          zIndex: services.length - index,
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
        });
      });

      /* ------------------------------
         LABEL + TOP RIGHT COPY
      ------------------------------ */
      gsap.fromTo(
        [labelRef.current, topRightRef.current],
        { y: -40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 0.4,
          },
        }
      );

      /* ------------------------------
         CARD FLIP SEQUENCE (PINNED)
      ------------------------------ */
      const cardsTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=200%', // 2 transitions = 3 cards
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Card 01 → Card 02
      cardsTl
        .to(cardRefs.current[0], {
          rotationX: 90,
          opacity: 0,
          ease: 'power2.inOut',
        }, 0)
        .to(cardRefs.current[1], {
          rotationX: 0,
          opacity: 1,
          ease: 'power2.inOut',
        }, 0);

      // Card 02 → Card 03
      cardsTl
        .to(cardRefs.current[1], {
          rotationX: 90,
          opacity: 0,
          ease: 'power2.inOut',
        }, 1)
        .to(cardRefs.current[2], {
          rotationX: 0,
          opacity: 1,
          ease: 'power2.inOut',
        }, 1);

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-[15vh] z-30"
      style={{
        background: 'linear-gradient(180deg, rgba(5,16,32,0.98) 0%, rgba(10,22,40,0.95) 100%)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Top left label */}
      <div ref={labelRef} className="absolute left-[3vw] sm:left-[6vw] top-[8vh] sm:top-[10vh]">
        <span
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'rgba(0,212,255,0.8)' }}
        >
          Services
        </span>
      </div>

      {/* Top right description */}
      <div
        ref={topRightRef}
        className="hidden sm:block absolute right-[6vw] top-[10vh] w-[30vw] max-w-[360px] text-right"
      >
        <p
          className="text-sm leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.6)' }}
        >
          From insight to delivery—one team, one timeline, one clear voice.
        </p>
      </div>

      {/* Cards Container */}
      <div
        ref={cardsContainerRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] sm:w-[80vw] md:w-[72vw] max-w-[1000px] h-[70vh] sm:h-[60vh] md:h-[54vh] max-h-[500px]"
        style={{ perspective: '1200px' }}
      >
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <div
              key={service.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}

              className="absolute inset-0 rounded-lg overflow-hidden border"
              style={{
                background: 'rgba(15,30,50,0.8)',
                borderColor: 'rgba(0,150,255,0.2)',
                backdropFilter: 'blur(10px)',
                willChange: 'transform, opacity',
              }}
            >
              <div className="flex h-full flex-col md:flex-row">
                {/* Left */}
                <div className="flex-1 p-4 sm:p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div
                      className="w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(0,150,255,0.15)' }}
                    >
                      <Icon className="w-4 sm:w-5 h-4 sm:h-5 text-[#00d4ff]" />
                    </div>
                    <span
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                    >
                      0{service.id}
                    </span>
                  </div>

                  <h3
                    className="font-display text-lg sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4"
                    style={{ color: 'rgba(255,255,255,0.95)' }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="text-xs sm:text-sm md:text-base leading-relaxed max-w-[320px]"
                    style={{ color: 'rgba(255,255,255,0.6)' }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Right */}
                <div className="hidden md:block w-[45%] h-full relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ filter: 'saturate(0.7) contrast(1.1)' }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to right, rgba(15,30,50,1), transparent)',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
