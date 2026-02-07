import { useRef, useLayoutEffect, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '120+', label: 'Campaigns shipped' },
  { value: '87%', label: 'Average efficiency gain' },
  { value: '12', label: 'Markets active' },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const [rotation, setRotation] = useState(0);

  // Continuous rotation animation for the 3D element
  useEffect(() => {
    let animationId: number;
    let lastTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const delta = now - lastTime;
      lastTime = now;
      
      setRotation(prev => (prev + delta * 0.02) % 360);
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Stats blocks stagger
      const statBlocks = statsRef.current?.querySelectorAll('.stat-block');
      if (statBlocks) {
        gsap.fromTo(
          statBlocks,
          { x: '-8vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 0.4,
            },
          }
        );
      }

      // 3D object
      gsap.fromTo(
        globeRef.current,
        { x: '10vw', scale: 0.85, rotateY: -25, opacity: 0 },
        {
          x: 0,
          scale: 1,
          rotateY: 0,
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

      // Caption
      gsap.fromTo(
        captionRef.current,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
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
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center z-50 py-[15vh]"
      style={{
        background: 'linear-gradient(180deg, rgba(5, 16, 32, 0.98) 0%, rgba(10, 22, 40, 0.95) 100%)',
      }}
    >
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {/* Left Column - Stats */}
        <div
          ref={statsRef}
          className="w-full md:w-1/2 h-auto md:h-full flex flex-col justify-center px-[3vw] sm:px-[6vw] py-8 md:py-0 md:pl-[6vw] md:pr-[4vw]"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-block mb-8 md:mb-12 last:mb-0"
            >
              <div className="flex items-baseline gap-2 sm:gap-4">
                <span 
                  className="font-display text-5xl sm:text-7xl md:text-8xl font-black leading-none tracking-tight"
                  style={{
                    background: 'linear-gradient(135deg, #00d4ff 0%, #0096ff 50%, #0066cc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </span>
              </div>
              <span 
                className="font-mono text-xs sm:text-sm uppercase tracking-widest mt-2 block"
                style={{ color: 'rgba(255, 255, 255, 0.5)' }}
              >
                {stat.label}
              </span>
              {index < stats.length - 1 && (
                <div 
                  className="mt-6 sm:mt-8 w-full" 
                  style={{ height: '1px', background: 'linear-gradient(90deg, rgba(0, 150, 255, 0.3), transparent)' }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Right Column - 3D Object */}
        <div className="w-full md:w-1/2 h-auto md:h-full flex flex-col items-center justify-center px-[3vw] sm:px-[6vw] py-8 md:py-0 md:pr-[6vw] md:pl-[4vw]">
          <div
            ref={globeRef}
            className="relative w-[50vw] sm:w-[40vw] md:w-[30vw] h-[50vw] sm:h-[40vw] md:h-[30vw] max-w-[300px] md:max-w-[400px] max-h-[300px] md:max-h-[400px]"
            style={{
              willChange: 'transform, opacity',
              perspective: '1000px',
            }}
          >
            {/* Abstract 3D Sphere */}
            <div
              className="absolute inset-0"
              style={{
                transform: `rotateY(${rotation}deg) rotateX(15deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 0.1s linear',
              }}
            >
              {/* Main sphere */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, rgba(0, 212, 255, 0.3), transparent 50%), radial-gradient(circle at 70% 70%, rgba(0, 150, 255, 0.15), transparent 40%), linear-gradient(135deg, #0a1a2a 0%, #050a10 100%)',
                  boxShadow: 'inset -20px -20px 60px rgba(0,0,0,0.8), inset 20px 20px 60px rgba(0,150,255,0.05), 0 0 80px rgba(0, 212, 255, 0.15)',
                }}
              />
              
              {/* Orbital rings */}
              {[0, 60, 120].map((angle, i) => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    transform: `rotateX(${angle}deg) rotateY(${angle * 0.5}deg) scale(${1 + i * 0.15})`,
                  }}
                />
              ))}

              {/* Glowing points */}
              {[
                { x: '20%', y: '30%' },
                { x: '70%', y: '25%' },
                { x: '50%', y: '70%' },
                { x: '80%', y: '60%' },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    left: pos.x,
                    top: pos.y,
                    background: '#00d4ff',
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.8)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Caption */}
          <p
            ref={captionRef}
            className="mt-6 sm:mt-8 md:mt-12 text-center text-xs sm:text-sm md:text-base max-w-[280px]"
            style={{ color: 'rgba(255, 255, 255, 0.5)' }}
          >
            Built for scale. Tuned for culture.
          </p>
        </div>
      </div>
    </section>
  );
}