import { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function LogoIcon({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Blue oval background with gradient */}
      <ellipse cx="60" cy="60" rx="55" ry="46" fill="url(#logoBlueGrad)" />
      
      {/* White background stripes */}
      <rect x="5" y="42" width="110" height="9" fill="white" fillOpacity="0.85" />
      <rect x="5" y="78" width="110" height="4" fill="white" fillOpacity="0.4" />

      {/* Wheel representing Wheelchair and enclosing a brain */}
      <circle cx="42" cy="74" r="23" stroke="#0e1bdf" strokeWidth="4" fill="#ffffff" />
      
      {/* Highly stylized brain pattern inside the wheel */}
      <path d="M 36,62 C 30,62 26,68 26,74 C 26,80 32,84 36,84 C 36,85 38,86 41,86 C 41,74 38,74 36,62 Z" fill="#9bc3ff" opacity="0.85" />
      <path d="M 36,62 C 38,62 41,66 41,74 L 41,86" stroke="#0035a9" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 33,67 C 31,69 31,73 34,75" stroke="#0035a9" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M 37,79 C 32,79 31,82 35,83" stroke="#0035a9" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      
      <path d="M 46,62 C 52,62 56,68 56,74 C 56,80 50,84 46,84 C 46,85 44,86 42,86 C 42,74 44,74 46,62 Z" fill="#b9d6ff" opacity="0.85" />
      <path d="M 46,62 C 44,62 42,66 42,74 L 42,86" stroke="#0035a9" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 49,67 C 51,69 51,73 48,75" stroke="#0035a9" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M 45,79 C 50,79 51,82 47,83" stroke="#0035a9" strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* Wheelchair Person Figure in bold blue */}
      <circle cx="38" cy="28" r="9" fill="#0022cc" />
      <path d="M 37,36 C 39,52 32,58 24,59" stroke="#0022cc" strokeWidth="6" strokeLinecap="round" fill="none" strokeLinejoin="round" />
      <path d="M 41,41 Q 54,43 47,58" stroke="#0022cc" strokeWidth="5.2" strokeLinecap="round" fill="none" strokeLinejoin="round" />
      <path d="M 23,59 L 52,59" stroke="#0022cc" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M 52,59 L 52,72" stroke="#0022cc" strokeWidth="5.5" strokeLinecap="round" strokeJoin="round" fill="none" />

      {/* Brand Label Accent Overlay */}
      <text x="64" y="65" fontFamily="'Space Grotesk', 'Inter', sans-serif" fontWeight="950" fontSize="16.5" fill="#f43f5e" stroke="#1e1b4b" strokeWidth="1.2" letterSpacing="0.5">C.REHA.N</text>

      <defs>
        <radialGradient id="logoBlueGrad" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
          <stop offset="0%" stopColor="#4377ff" />
          <stop offset="75%" stopColor="#0a2aff" />
          <stop offset="100%" stopColor="#00096b" />
        </radialGradient>
      </defs>
    </svg>
  );
}

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'especialidades', label: 'Especialidades' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'orientacion', label: 'Asesor de Síntomas' },
    { id: 'testimonios', label: 'Testimonios' },
    { id: 'ubicacion', label: 'Ubicación y Horarios' },
    { id: 'contacto', label: 'Contacto y Citas' }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-teal-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('inicio')} 
            className="flex items-center gap-3.5 group text-left focus:outline-none"
            id="nav-logo"
          >
            <div className="group-hover:scale-105 transition-transform duration-250 flex-shrink-0">
              <LogoIcon className="h-14 w-14" />
            </div>
            <div>
              <span className="block font-sans text-xl font-black text-slate-800 tracking-tight leading-none group-hover:text-teal-600 transition-colors">
                C.REHA.N
              </span>
              <span className="block text-[10px] font-bold text-teal-600 uppercase tracking-widest mt-1.5 whitespace-nowrap">
                Rehabilitación Neurológica
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus:outline-none ${
                    isActive 
                      ? 'text-teal-700' 
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeBubbleNav"
                      className="absolute inset-0 bg-teal-50/70 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Contact / CTA Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:+34900100200" 
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-teal-600 transition-colors font-medium border-r border-slate-200 pr-4"
              id="nav-phone-link"
            >
              <Phone className="h-4 w-4 text-teal-500 animate-pulse" />
              <span>900 100 200</span>
            </a>
            
            <button
              onClick={() => handleNavClick('contacto')}
              id="cta-nav-button"
              className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:from-teal-600 hover:to-cyan-700 transition-all shadow-md shadow-teal-500/10 hover:shadow-teal-500/20 active:scale-[0.98] cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Agendar Cita</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden gap-2">
            <a 
              href="tel:+34900100200" 
              className="sm:hidden bg-teal-50 text-teal-600 p-2.5 rounded-xl flex items-center justify-center"
              id="phone-cta-mobile"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="menu-toggle-mobile"
              className="text-slate-600 hover:text-slate-900 p-2.5 rounded-xl hover:bg-slate-50 focus:outline-none flex items-center justify-center border border-slate-100"
              aria-label="Abrir menú"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-t border-slate-100 bg-white overflow-hidden shadow-inner"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    id={`mobile-nav-item-${item.id}`}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-colors focus:outline-none ${
                      isActive 
                        ? 'bg-teal-50/65 text-teal-700 font-bold border-l-4 border-teal-500' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3 px-4">
                <a 
                  href="tel:+34900100200"
                  className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl text-slate-700 font-semibold"
                >
                  <Phone className="h-4 w-4 text-teal-500" />
                  <span>Llamar al 900 100 200</span>
                </a>
                <button
                  onClick={() => handleNavClick('contacto')}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-center py-3.5 rounded-xl font-bold hover:shadow-md transition-shadow flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Solicitar Valoración</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
