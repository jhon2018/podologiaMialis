import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandEmblem } from './BrandMark';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Consulta' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBFD]/95 backdrop-blur-md border-b border-[#E5E3F0]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-[#252669] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA89A] rounded-lg"
        >
          <BrandEmblem className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
            Podología Mialis
          </span>
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4D6E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#252669] border-b-2 border-transparent hover:border-[#2EA89A] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2EA89A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2EA89A] hover:bg-[#218579] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2EA89A]"
          >
            Reservar cita
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#252669] hover:bg-[#ECF8F6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E3F0] bg-white px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-3 rounded-lg text-base font-medium text-[#252669] hover:bg-[#ECF8F6] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#E5E3F0]">
            <button
              type="button"
              onClick={handleMobileBook}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#2EA89A] hover:bg-[#218579] rounded-xl transition-colors cursor-pointer"
            >
              Reservar cita en línea
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
