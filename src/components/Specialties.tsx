import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIALTIES } from '../data';
import { Specialty } from '../types';
import { 
  Activity, 
  Dumbbell, 
  HeartHandshake, 
  Baby, 
  ShieldAlert, 
  Check, 
  ChevronRight, 
  Calendar,
  Users,
  BriefcaseMedical
} from 'lucide-react';

interface SpecialtiesProps {
  onBookSpecialty: (specialtyId: string) => void;
}

export default function Specialties({ onBookSpecialty }: SpecialtiesProps) {
  const [selectedId, setSelectedId] = useState<string>('fisiatras');

  const getIcon = (iconName: string, customClass?: string) => {
    let color = 'text-teal-600';
    if (iconName === 'Dribbble') color = 'text-slate-700';
    else if (iconName === 'HeartHandshake') color = 'text-indigo-600';
    else if (iconName === 'Baby') color = 'text-pink-500';
    else if (iconName === 'ShieldAlert') color = 'text-rose-600';

    const finalClass = customClass || `h-6 w-6 ${color}`;

    switch (iconName) {
      case 'Activity':
        return <Activity className={finalClass} />;
      case 'Dribbble':
        return <Dumbbell className={finalClass} />;
      case 'HeartHandshake':
        return <HeartHandshake className={finalClass} />;
      case 'Baby':
        return <Baby className={finalClass} />;
      case 'ShieldAlert':
        return <ShieldAlert className={finalClass} />;
      default:
        return <Activity className={finalClass} />;
    }
  };

  const currentSpecialty = SPECIALTIES.find(s => s.id === selectedId) || SPECIALTIES[0];
  const activeCategory = currentSpecialty.category || 'patologia';

  return (
    <section id="especialidades" className="py-20 bg-slate-50 border-t border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full">
            Especialidades Médicas y Clínicas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Nuestra Cartera Profesional C.REHA.N
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Combinamos médicos especialistas de primer nivel con programas de rehabilitación intensiva diseñados para optimizar el pronóstico funcional de cada paciente.
          </p>
        </div>

        {/* All Specialties (Subpages) listed directly at the top. No dropdowns! */}
        <div className="max-w-5xl mx-auto space-y-6 mb-10 bg-slate-100 p-6 rounded-3xl border border-slate-250 shadow-inner">
          
          {/* Group 1: Médicos Especialistas */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4.5 w-4.5 text-teal-600" />
              <span className="text-xs font-black uppercase text-slate-500 tracking-wider">
                Especialistas Médicos
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SPECIALTIES.filter(s => s.category === 'medica').map((spec) => {
                const isSelected = spec.id === selectedId;
                return (
                  <button
                    key={spec.id}
                    onClick={() => setSelectedId(spec.id)}
                    id={`spec-btn-${spec.id}`}
                    className={`px-4.5 py-2.5 rounded-2xl border text-xs font-extrabold transition-all duration-200 flex items-center gap-2.5 shadow-sm hover:shadow active:scale-95 cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]'
                        : 'bg-white hover:bg-white border-slate-200/70 hover:border-slate-300 text-slate-750'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {getIcon(spec.iconName, isSelected ? "h-4 w-4 text-teal-400" : "h-4 w-4 text-slate-500")}
                    </div>
                    <span>{spec.name.split(' (')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Group 2: Programas y Abordajes de Patologías */}
          <div className="border-t border-slate-200 pt-4">
            <div className="flex items-center gap-2 mb-3">
              <BriefcaseMedical className="h-4.5 w-4.5 text-teal-600" />
              <span className="text-xs font-black uppercase text-slate-500 tracking-wider">
                Áreas de Abordaje Clínico y Patologías
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SPECIALTIES.filter(s => s.category === 'patologia').map((spec) => {
                const isSelected = spec.id === selectedId;
                return (
                  <button
                    key={spec.id}
                    onClick={() => setSelectedId(spec.id)}
                    id={`spec-btn-${spec.id}`}
                    className={`px-4.5 py-2.5 rounded-2xl border text-xs font-extrabold transition-all duration-200 flex items-center gap-2.5 shadow-sm hover:shadow active:scale-95 cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]'
                        : 'bg-white hover:bg-white border-slate-200/70 hover:border-slate-300 text-slate-750'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {getIcon(spec.iconName, isSelected ? "h-4 w-4 text-teal-400" : "h-4 w-4 text-slate-500")}
                    </div>
                    <span>{spec.name.split(' (')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Central Detailed Card (Full width under selection options) */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-lg shadow-slate-100 flex flex-col justify-between h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl -z-10" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 flex-1"
              >
                {/* Category Pill + Title */}
                <div>
                  <span className="text-teal-600 font-extrabold text-xs uppercase tracking-wider block mb-1">
                    {activeCategory === 'medica' ? 'Cuerpo Médico Consultor' : 'Área de Abordaje Clínico'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                    {currentSpecialty.name}
                  </h3>
                  <p className="text-slate-600 mt-4 leading-relaxed text-sm sm:text-base">
                    {currentSpecialty.fullDesc}
                  </p>
                </div>

                {/* Grid of Symptoms and Approaches */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Symptoms Panel */}
                  <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-100/50">
                    <h4 className="text-xs font-black tracking-widest text-rose-800 uppercase mb-3">
                      {activeCategory === 'medica' ? 'Cuándo Solicitar Consulta / Síntomas' : 'Sintomatología Frecuente'}
                    </h4>
                    <ul className="space-y-2.5">
                      {currentSpecialty.symptoms.map((symptom, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                          <span>{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Approaches Panel */}
                  <div className="p-5 rounded-2xl bg-teal-50/50 border border-teal-100/50">
                    <h4 className="text-xs font-black tracking-widest text-teal-800 uppercase mb-3">
                      {activeCategory === 'medica' ? 'Procedimientos y Tratamientos' : 'Nuestras Terapias'}
                    </h4>
                    <ul className="space-y-2.5">
                      {currentSpecialty.approaches.map((approach, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                          <Check className="h-4 w-4 text-teal-600 mt-0.5 flex-shrink-0" />
                          <span>{approach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

            {/* Action area */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Valoración Básica Inicial
                </span>
                <span className="block text-base font-extrabold text-slate-800">
                  Sin Costo de Admisión
                </span>
              </div>
              
              <button
                onClick={() => onBookSpecialty(currentSpecialty.id)}
                id="spec-book-cta"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-teal-400" />
                <span>Consultar sobre {currentSpecialty.name.split(' (')[0]}</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
