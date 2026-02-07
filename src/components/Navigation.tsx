import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ContactFormModal from './ContactFormModal';

const navLinks = [
  { label: 'Our Clients', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Get in touch', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const sectionMap: Record<string, number> = {
      '#work': 3,
      '#services': 2,
      '#about': 1,
      '#contact': 5,
    };

    const sectionIndex = sectionMap[href];
    if (sectionIndex !== undefined) {
      const sections = document.querySelectorAll('section, footer');
      if (sections[sectionIndex]) {
        sections[sectionIndex].scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <ContactFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'py-3'
            : 'py-5'
        }`}
        style={{
          background: isScrolled 
            ? 'rgba(10, 22, 40, 0.9)' 
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        }}
      >
        <div className="px-[6vw] flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="transition-opacity hover:opacity-80"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img 
              src="/tapcore_logo.png" 
              alt="Tapcore Media"
              className="h-8 sm:h-10 md:h-12 w-auto"
              style={{ 
                filter: 'drop-shadow(0 2px 10px rgba(0, 150, 255, 0.3))',
              }}
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs lg:text-sm transition-colors"
                style={{ color: 'rgba(255, 255, 255, 0.7)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#00d4ff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
                }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
              >
                {link.label}
              </a>
            ))}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="btn-primary text-xs lg:text-sm py-2 px-4 lg:px-5"
            >
              Start a project
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            style={{ color: 'rgba(255, 255, 255, 0.9)' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[99] transition-all duration-500 md:hidden ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'rgba(10, 22, 40, 0.98)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 sm:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-display text-xl sm:text-2xl md:text-3xl font-bold transition-colors"
              style={{ color: 'rgba(255, 255, 255, 0.9)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00d4ff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              }}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
          <button 
            onClick={() => {
              setIsModalOpen(true);
              setIsMobileMenuOpen(false);
            }}
            className="btn-primary mt-4 text-sm sm:text-base"
          >
            Start a project
          </button>
        </div>
      </div>
    </>
  );
}