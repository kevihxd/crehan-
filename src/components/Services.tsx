import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { 
  Accessibility, 
  Sparkles, 
  Mic, 
  BrainCircuit, 
  Cpu, 
  Clock, 
  UserCheck, 
  Star, 
  ArrowRight,
  X,
  Activity,
  Heart,
  Layers,
  Eye,
  Stethoscope,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'servicio' | 'procedimiento'>('servicio');
  const [activeIntensity, setActiveIntensity] = useState<string>('todos');
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getIcon = (id: string) => {
    switch (id) {
      case 'fisioterapia':
        return <Accessibility className="h-6 w-6 text-teal-600" />;
      case 'terapia-ocupacional':
        return <Sparkles className="h-6 w-6 text-indigo-600" />;
      case 'logopedia':
        return <Mic className="h-6 w-6 text-pink-500" />;
      case 'neuropsicologia':
        return <BrainCircuit className="h-6 w-6 text-purple-600" />;
      case 'electromiografia':
        return <Activity className="h-6 w-6 text-emerald-600" />;
      case 'plasma-rico':
        return <Heart className="h-6 w-6 text-rose-500" />;
      case 'ecos-todo-tipo':
        return <Layers className="h-6 w-6 text-sky-500" />;
      case 'neurotecnologia':
        return <Cpu className="h-6 w-6 text-cyan-600" />;
      
      // Procedimientos
      case 'electroencefalograma':
        return <Activity className="h-6 w-6 text-violet-600" />;
      case 'electrocardiograma':
        return <Heart className="h-6 w-6 text-rose-600" />;
      case 'ecografia-general':
        return <Layers className="h-6 w-6 text-emerald-600" />;
      case 'ecografia-doppler':
        return <Cpu className="h-6 w-6 text-amber-600" />;
      case 'ecografia-transcraneal':
        return <BrainCircuit className="h-6 w-6 text-blue-600" />;
      case 'emisiones-otoacusticas':
        return <Mic className="h-6 w-6 text-amber-500" />;
      case 'potenciales-evocados':
        return <Eye className="h-6 w-6 text-indigo-500" />;
      case 'nasofaringolarongoscopia':
        return <Stethoscope className="h-6 w-6 text-sky-600" />;
      case 'terapia-dolor':
        return <ShieldCheck className="h-6 w-6 text-teal-600" />;
      case 'terapia-neural':
        return <Zap className="h-6 w-6 text-emerald-500" />;
      case 'ondas-choque':
        return <Zap className="h-6 w-6 text-orange-500" />;
      case 'presoterapia':
        return <Accessibility className="h-6 w-6 text-sky-600" />;
      default:
        return <Accessibility className="h-6 w-6 text-teal-600" />;
    }
  };

  const getFilteredItems = () => {
    // 1. Filter by category (Tab)
    const categorySorted = SERVICES.filter(s => s.category === activeTab);
    // 2. Filter by intensity if tab is 'servicio' (Since procedures are mostly 'Baja')
    if (activeTab === 'servicio' && activeIntensity !== 'todos') {
      return categorySorted.filter(s => s.intensity === activeIntensity);
    }
    return categorySorted;
  };

  const filteredItems = getFilteredItems();

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          <div className="max-w-2xl">
            <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full inline-block">
              Nuestra Cartera Clínica
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Servicios y Procedimientos Especializados
            </h2>
            <p className="text-slate-600 mt-3 text-base leading-relaxed">
              Disponemos de tratamientos terapéuticos integrales de rehabilitación neuromuscular, respaldados por un catálogo completo de procedimientos de diagnóstico y estimulación clínica.
            </p>
          </div>

          {/* Tab Selector (Servicios vs Procedimientos) */}
          <div className="flex bg-slate-100 p-1.5 rounded-2xl items-center border border-slate-200/60 shadow-sm self-start lg:self-auto">
            <button
              onClick={() => {
                setActiveTab('servicio');
                setActiveIntensity('todos');
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all focus:outline-none cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'servicio'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Servicios</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === 'servicio' ? 'bg-teal-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {SERVICES.filter(s => s.category === 'servicio').length}
              </span>
            </button>
            <button
              onClick={() => {
                setActiveTab('procedimiento');
                setActiveIntensity('todos');
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all focus:outline-none cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'procedimiento'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Procedimientos</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === 'procedimiento' ? 'bg-teal-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {SERVICES.filter(s => s.category === 'procedimiento').length}
              </span>
            </button>
          </div>
        </div>

        {/* Filter controls by intensity ONLY highlighted for 'servicios' */}
        {activeTab === 'servicio' && (
          <div className="flex flex-wrap items-center gap-2 mb-8 bg-slate-50 p-2 rounded-2xl border border-slate-150 w-fit">
            <span className="text-[11px] font-bold text-slate-400 pl-2 pr-1 uppercase tracking-wider">Filtrar Carga:</span>
            {['todos', 'Alta', 'Media', 'Baja'].map((intensity) => (
              <button
                key={intensity}
                onClick={() => setActiveIntensity(intensity)}
                id={`filter-intensity-${intensity}`}
                className={`px-4 py-1.5 rounded-xl text-xs font-extrabold capitalize transition-all focus:outline-none cursor-pointer ${
                  activeIntensity === intensity 
                    ? 'bg-white text-teal-700 shadow-sm border border-slate-200' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {intensity === 'todos' ? 'Ver Todos' : `Intensidad ${intensity}`}
              </button>
            ))}
          </div>
        )}

        {/* Content Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const intensityColor = item.intensity === 'Alta' 
              ? 'bg-rose-50 text-rose-700 border-rose-150' 
              : item.intensity === 'Media' 
                ? 'bg-amber-50 text-amber-800 border-amber-150' 
                : 'bg-teal-50 text-teal-700 border-teal-150';

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group bg-white rounded-3xl border border-slate-200 hover:border-teal-400 transition-all hover:shadow-lg hover:shadow-slate-100 flex flex-col justify-between overflow-hidden relative p-8"
              >
                <div className="space-y-5">
                  {/* Icon & Intensity Badge */}
                  <div className="flex items-center justify-between">
                    <div className="bg-slate-50 p-4 rounded-2xl group-hover:bg-teal-50 group-hover:text-teal-600 transition-all inline-block border border-slate-100">
                      {getIcon(item.id)}
                    </div>
                    <span className={`px-2.5 py-1 text-[11px] font-extrabold rounded-full uppercase tracking-wider ${intensityColor}`}>
                      {item.category === 'servicio' ? `Carga ${item.intensity}` : 'Examen Clínico'}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight group-hover:text-teal-700 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-slate-500 font-medium text-xs sm:text-sm mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Duration details */}
                  <div className="flex items-center gap-2 text-slate-400 font-bold text-[11px] tracking-wide">
                    <Clock className="h-4 w-4 text-slate-300" />
                    <span>DURACIÓN APROX: {item.duration.toUpperCase()}</span>
                  </div>
                </div>

                {/* Footer Trigger Buttons */}
                <div className="mt-8 pt-5 border-t border-slate-150 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(item)}
                    id={`btn-open-serv-${item.id}`}
                    className="text-teal-600 hover:text-teal-700 text-xs font-black tracking-widest uppercase flex items-center gap-1.5 focus:outline-none cursor-pointer"
                  >
                    <span>Ver Detalles</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <button
                    onClick={() => onSelectService(item.id)}
                    id={`btn-direct-serv-${item.id}`}
                    className="bg-slate-100 text-slate-700 hover:bg-teal-500 hover:text-white px-3.5 py-2 rounded-xl transition-all font-black text-xs cursor-pointer"
                    title="Reservar Cita"
                  >
                    Agendar
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic sliding details layout modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]"
                id="service-modal-box"
              >
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  id="btn-close-service-modal"
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors focus:outline-none"
                  aria-label="Cerrar ventana"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Header info */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-teal-50 p-3 rounded-2xl">
                    {getIcon(selectedService.id)}
                  </div>
                  <div>
                    <span className="text-teal-600 font-extrabold text-[11px] uppercase tracking-widest block">
                      {selectedService.category === 'servicio' ? 'Detalle Terapéutico' : 'Especificación del Procedimiento'}
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight">
                      {selectedService.name}
                    </h3>
                  </div>
                </div>

                {/* Grid benefits / specialists */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Benefits / Indications */}
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-3.5">
                      <Star className="h-4 w-4 text-teal-500" />
                      <span>{selectedService.category === 'servicio' ? 'Beneficios Clave' : 'Indicaciones Clínicas'}</span>
                    </h4>
                    <ul className="space-y-3">
                      {selectedService.benefits && selectedService.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700">
                          <span className="h-5 w-5 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                            ✓
                          </span>
                          <span className="leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Specialists / Duration info */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                        <UserCheck className="h-4 w-4 text-indigo-500" />
                        <span>Profesionales Asignados</span>
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedService.specialists && selectedService.specialists.map((spec, i) => (
                          <li key={i} className="bg-slate-50 border border-slate-100 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-700">
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-teal-50/50 border border-teal-100/30 p-4 rounded-2xl">
                      <span className="block text-xs font-bold text-teal-700">Protocolo Sanitario</span>
                      <p className="text-[11px] font-semibold text-slate-600 mt-1">
                        Todos nuestros equipamientos se esterilizan y verifican electrónicamente previo y posterior a cada paciente para asegurar un estándar asistencial absoluto.
                      </p>
                    </div>
                  </div>

                </div>

                {/* Footer action */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex gap-3 justify-end">
                  <button
                    onClick={() => setSelectedService(null)}
                    id="btn-modal-cancel"
                    className="px-5 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    Volver
                  </button>
                  <button
                    onClick={() => {
                      onSelectService(selectedService.id);
                      setSelectedService(null);
                    }}
                    id="btn-modal-confirm"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl text-xs shadow transition-all cursor-pointer"
                  >
                    Agendar Cita
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
