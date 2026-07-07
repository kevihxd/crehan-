import { useState, useEffect } from 'react';
import Navbar, { LogoIcon } from './components/Navbar';
import Hero from './components/Hero';
import Specialties from './components/Specialties';
import Services from './components/Services';
import InteractiveQuiz from './components/InteractiveQuiz';
import Testimonials from './components/Testimonials';
import LocationSchedule from './components/LocationSchedule';
import AppointmentForm from './components/AppointmentForm';
import { 
  Building2, 
  Sparkles, 
  Stethoscope, 
  HelpCircle, 
  Plus, 
  Minus,
  Brain,
  Mail,
  Phone,
  MapPin,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [preselectedSpecialty, setPreselectedSpecialty] = useState<string>('');
  const [preselectedService, setPreselectedService] = useState<string>('');

  // FAQ accordion state
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: '¿Cómo funciona la primera sesion de valoración gratuita?',
      a: 'La primera sesión es una entrevista coordinada con nuestro neurólogo y fisiatra de enlace. Evaluamos el historial clínico disponible (informes hospitalarios), realizamos un examen biomecánico breve y proponemos las disciplinas de terapia prioritarias sin costo alguno.'
    },
    {
      q: '¿Prestan tratamiento domiciliario si el paciente no puede trasladarse?',
      a: 'Sí. Contamos con una unidad especial de neurorehabilitación a domicilio para las fases iniciales del tratamiento de pacientes con alta inmovilidad post-ictus o lesiones medulares agudas.'
    },
    {
      q: '¿Con qué aseguradoras o mutuas médicas colaboran?',
      a: 'Colaboramos activamente con las principales compañías aseguradoras nacionales y mutuas de accidentes laborales. También asistimos a las familias en la gestión del cheque-servicio de la Ley de Dependencia.'
    },
    {
      q: '¿Cuánto tiempo dura el tratamiento de rehabilitación neurológica?',
      a: 'Dado que cada lesión cerebral es singular, los tiempos varían. Estructuramos el progreso en bloques semanales con reevaluaciones objetivas informatizadas cada 4 semanas para adaptar la intensidad terapéutica.'
    }
  ];

  // Scroll to top whenever activeSection changes to simulate a new page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [activeSection]);

  const handleNavigateToBooking = (specialtyId: string, serviceId?: string) => {
    if (specialtyId) {
      setPreselectedSpecialty(specialtyId);
    }
    if (serviceId) {
      setPreselectedService(serviceId);
    }

    setActiveSection('contacto');
  };

  const handleClearPreselections = () => {
    setPreselectedSpecialty('');
    setPreselectedService('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-teal-500 selection:text-white flex flex-col antialiased">
      
      {/* Sticky Navigation bar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Sections (Render active "page" dynamically like WordPress) */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {activeSection === 'inicio' && (
              <>
                {/* HERO INTRO */}
                <Hero onNavigate={(sectionId) => {
                  setActiveSection(sectionId);
                }} />

                {/* CLINICAL VISION & VALUES BANNER */}
                <section className="py-12 bg-white border-t border-b border-teal-50">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-teal-50/20 border border-teal-100/30">
                        <div className="p-3 bg-teal-500 text-white rounded-xl flex-shrink-0">
                          <Stethoscope className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-800">Dirección Médica Senior</h4>
                          <p className="text-xs text-slate-500 mt-1 font-semibold leading-relaxed">
                            Casos coordinados por médicos fisiatras certificados con amplia trayectoria hospitalaria.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-indigo-50/20 border border-indigo-100/30">
                        <div className="p-3 bg-indigo-500 text-white rounded-xl flex-shrink-0">
                          <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-800">Espíritu Centrado en el Paciente</h4>
                          <p className="text-xs text-slate-500 mt-1 font-semibold leading-relaxed">
                            Tratamiento cercano e individual con ratios máximos de un terapeuta por paciente.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-amber-50/20 border border-amber-100/30">
                        <div className="p-3 bg-amber-500 text-white rounded-xl flex-shrink-0">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-800">Instalaciones de Primer Nivel</h4>
                          <p className="text-xs text-slate-500 mt-1 font-semibold leading-relaxed">
                            Acceso 100% adaptado para personas de baja movilidad sin barreras ni escalones.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Home Welcome Page Block */}
                <section className="py-20 bg-slate-50 border-b border-slate-100">
                  <div className="max-w-4xl mx-auto px-4 text-center">
                    <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full inline-block">
                      Bienvenidos a C.REHA.N
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-4 tracking-tight">
                      Rehabilitación Neurológica Avanzada e Individualizada
                    </h3>
                    <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed">
                      Navegue por las subpáginas en el menú superior para conocer nuestra cartera completa de especialidades clínicas, procedimientos médicos, estimación de síntomas y agendamiento de citas directas.
                    </p>
                    <div className="flex justify-center gap-4 mt-10 flex-wrap">
                      <button
                        onClick={() => setActiveSection('especialidades')}
                        className="bg-slate-900 text-white hover:bg-slate-800 px-6.5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-95"
                      >
                        Ver Especialidades Médicas
                      </button>
                      <button
                        onClick={() => setActiveSection('servicios')}
                        className="bg-white text-slate-700 border border-slate-200 hover:border-slate-300 px-6.5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm active:scale-95"
                      >
                        Explorar Servicios y Procedimientos
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}

            {activeSection === 'especialidades' && (
              <Specialties onBookSpecialty={(specId) => handleNavigateToBooking(specId)} />
            )}

            {activeSection === 'servicios' && (
              <Services onSelectService={(serviceId) => handleNavigateToBooking('', serviceId)} />
            )}

            {activeSection === 'orientacion' && (
              <InteractiveQuiz onSuggestAppointment={(suggestedServiceId) => handleNavigateToBooking('', suggestedServiceId)} />
            )}

            {activeSection === 'testimonios' && (
              <Testimonials />
            )}

            {activeSection === 'ubicacion' && (
              <LocationSchedule />
            )}

            {activeSection === 'contacto' && (
              <>
                <AppointmentForm 
                  preselectedSpecialtyId={preselectedSpecialty}
                  preselectedServiceId={preselectedService}
                  onClearPreselections={handleClearPreselections}
                />

                {/* FAQs under Contact on the Contact page */}
                <section className="py-20 bg-slate-50 border-t border-slate-100">
                  <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    
                    <div className="text-center mb-12">
                      <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full inline-block">
                        Preguntas Frecuentes
                      </span>
                      <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
                        Respondemos sus Inquietudes Clínicas
                      </h2>
                      <p className="text-slate-500 mt-2 text-xs sm:text-sm font-semibold max-w-lg mx-auto">
                        No dude en contactar con nuestro equipo de admisiones si requiere explicaciones adicionales sobre los expedientes o copagos.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {faqs.map((faq, index) => {
                        const isOpen = openFaqIdx === index;
                        return (
                          <div 
                            key={index} 
                            className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden transition-shadow hover:shadow-sm"
                          >
                            <button
                              onClick={() => setOpenFaqIdx(isOpen ? null : index)}
                              id={`faq-toggle-${index}`}
                              className="w-full text-left p-5 sm:p-6 flex justify-between items-center focus:outline-none cursor-pointer"
                            >
                              <span className="font-bold text-slate-800 text-sm sm:text-base pr-4">
                                {faq.q}
                              </span>
                              <div className="h-7 w-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
                                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                              </div>
                            </button>
                            
                            <AnimatePresence>
                              {isOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <div className="px-5 sm:px-6 pb-6 text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold border-t border-slate-50 pt-4">
                                    {faq.a}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                </section>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* COMPREHENSIVE CLINIC FOOTER */}
      <footer className="bg-slate-900 text-white border-t border-slate-850 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <LogoIcon className="h-12 w-12" />
                <span className="font-sans text-xl font-black tracking-tight text-white">C.REHA.N</span>
              </div>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Centro de Rehabilitación Neurológica Integral Avanzada. Comprometidos con optimizar la plasticidad neuronal, recuperar la movilidad de marcha y devolver la autonomía.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                <Heart className="h-4 w-4 text-rose-500 fill-rose-500" />
                <span>Cuidado Especializado Transversal</span>
              </div>
            </div>

            {/* Quick Navigation Anchor Links */}
            <div>
              <h4 className="text-xs font-black uppercase text-slate-300 tracking-wider mb-4">
                Índice del Sitio
              </h4>
              <ul className="space-y-2 text-xs font-bold text-slate-400">
                {['inicio', 'especialidades', 'servicios', 'orientacion', 'testimonios', 'ubicacion', 'contacto'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        setActiveSection(item);
                      }}
                      className="hover:text-teal-400 transition-colors uppercase tracking-wider text-slate-400 cursor-pointer text-left focus:outline-none text-[10px]"
                    >
                      {item === 'inicio' ? 'Inicio' : item === 'orientacion' ? 'Asesor de Síntomas' : item === 'contacto' ? 'Contacto y Citas' : item === 'ubicacion' ? 'Ubicación' : item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialties Rapid links */}
            <div>
              <h4 className="text-xs font-black uppercase text-slate-300 tracking-wider mb-4">
                Especialistas Clínicos
              </h4>
              <ul className="space-y-2.5 text-xs font-semibold text-slate-400">
                <li>Foniatras (Habla y Deglución)</li>
                <li>Neurólogos Infantiles</li>
                <li>Fisiatras y Kinesiología</li>
                <li>Psicólogos Conductuales</li>
                <li>Pediatras del Desarrollo</li>
                <li>Neurólogos de Adultos</li>
              </ul>
            </div>

            {/* Contact details */}
            <div>
              <h4 className="text-xs font-black uppercase text-slate-300 tracking-wider mb-4">
                Contacto Directo
              </h4>
              <ul className="space-y-3.5 text-xs text-slate-400 font-semibold">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-teal-400 flex-shrink-0" />
                  <span>900 100 200 (Gratuito España)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-teal-400 flex-shrink-0" />
                  <span>contacto@crehan.es</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-teal-400 flex-shrink-0" />
                  <span>Av. de la Salud Neurológica, 24, Granada</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Copyright rules */}
          <div className="mt-12 pt-8 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-semibold gap-4">
            <p>© {new Date().getFullYear()} Centro de Rehabilitación Neurológica C.REHA.N. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <span className="hover:text-slate-400 cursor-pointer">Aviso Legal y Privacidad</span>
              <span>•</span>
              <span className="hover:text-slate-400 cursor-pointer">Política de Cookies</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
