import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Midnight Launch',
    category: 'Brand film + OOH',
    image: '/work_launch.jpg',
  },
  {
    id: 2,
    title: 'Signal',
    category: 'Product campaign',
    image: '/work_signal.jpg',
  },
  {
    id: 3,
    title: 'Habit Loop',
    category: 'Always-on social',
    image: '/work_habit.jpg',
  },
];

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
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

      // Cards animation
      cardRefs.current.forEach((card) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: '10vh', rotateY: 8, opacity: 0 },
            {
              y: 0,
              rotateY: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 60%',
                scrub: 0.4,
              },
            }
          );
        }
      });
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
      {/* Heading */}
      <h2
        ref={headingRef}
        className="font-display text-[6vw] md:text-[4vw] font-black uppercase tracking-tight mb-[6vh] px-[6vw]"
        style={{ color: 'rgba(255, 255, 255, 0.95)' }}
      >
        Selected Work
      </h2>

      {/* Horizontal Cards Container */}
      <div
        ref={cardsContainerRef}
        className="flex gap-[3vw] px-[6vw] overflow-x-auto pb-8 scrollbar-hide"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => { cardRefs.current[index] = el; }}
            className="flex-shrink-0 w-[62vw] md:w-[45vw] max-w-[600px] h-[44vh] max-h-[400px] group cursor-pointer"
            style={{ scrollSnapAlign: 'start', perspective: '1000px' }}
          >
            <div 
              className="relative w-full h-full rounded-lg overflow-hidden border transition-all duration-500 group-hover:border-cyan-400/50"
              style={{ 
                borderColor: 'rgba(0, 150, 255, 0.2)',
              }}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ filter: 'saturate(0.7) contrast(1.1)' }}
              />

              {/* Gradient Overlay */}
              <div 
                className="absolute inset-0" 
                style={{ background: 'linear-gradient(to top, rgba(5, 16, 32, 0.95), rgba(5, 16, 32, 0.4), transparent)' }}
              />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <div className="flex items-end justify-between">
                  <div>
                    <span 
                      className="font-mono text-xs uppercase tracking-widest mb-2 block"
                      style={{ color: 'rgba(0, 212, 255, 0.8)' }}
                    >
                      {project.category}
                    </span>
                    <h3 
                      className="font-display text-2xl md:text-3xl font-bold"
                      style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ background: 'linear-gradient(135deg, #00d4ff 0%, #0096ff 100%)' }}
                  >
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="px-[6vw] mt-6">
        <span 
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: 'rgba(255, 255, 255, 0.4)' }}
        >
          Scroll to see more
        </span>
      </div>
    </section>
  );
}