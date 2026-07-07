import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_STATIONS, TRANSIT_GUIDE } from '../data';
import { 
  MapPin, 
  Clock, 
  Car, 
  Compass, 
  Sparkles, 
  CalendarRange, 
  AlertCircle, 
  CheckCircle2, 
  Check 
} from 'lucide-react';

export default function LocationSchedule() {
  const [activeStationIdx, setActiveStationIdx] = useState<number>(0);
  const [activeTransitIdx, setActiveTransitIdx] = useState<number>(0);

  const activeStation = CLINIC_STATIONS[activeStationIdx];

  const scheduleHours = [
    { day: 'Lunes a Viernes', hours: '08:00 - 21:00', label: 'Horario continuado de terapias' },
    { day: 'Sábados', hours: '09:00 - 14:00', label: 'Sesiones concertadas especiales' },
    { day: 'Domingos y Festivos', hours: 'Cerrado', label: 'Atención administrativa inactiva' }
  ];

  return (
    <section id="ubicacion" className="py-20 bg-slate-50 border-b border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full inline-block">
            Ubicación y Calendario
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Nuestras Instalaciones y Cómo Llegar
          </h2>
          <p className="text-slate-600 mt-4 text-sm sm:text-base">
            Contamos con un centro inteligente de 600m² diseñado sin desniveles, totalmente adaptado para personas con movilidad reducida y equipado con tecnología biomédica.
          </p>
        </div>

        {/* Master layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Col 1 (7 cols): Map Simulator & Transit Guide */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Floor Map simulator */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-md shadow-slate-100/50">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-teal-600 animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="font-sans text-sm font-extrabold text-slate-800 uppercase tracking-wider">
                    Planimetría Interactiva del Centro
                  </span>
                </div>
                <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md">
                  6 Áreas Adaptadas
                </span>
              </div>

              {/* Graphical representation of the floor plan */}
              <div className="grid grid-cols-3 gap-3 bg-slate-900 p-4 rounded-2xl relative overflow-hidden h-48 sm:h-56">
                {CLINIC_STATIONS.map((station, idx) => {
                  const isActive = activeStationIdx === idx;
                  return (
                    <button
                      key={station.name}
                      onClick={() => setActiveStationIdx(idx)}
                      id={`btn-floor-station-${idx}`}
                      className={`relative rounded-xl border text-left p-3 flex flex-col justify-between transition-all focus:outline-none cursor-pointer ${
                        isActive 
                          ? 'bg-teal-500 border-white text-white shadow-lg' 
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      <span className="text-[9px] font-black uppercase flex items-center justify-between">
                        <span>SALA 0{idx + 1}</span>
                        {isActive && <span className="h-1.5 w-1.5 bg-white rounded-full animate-ping" />}
                      </span>
                      <span className="font-bold text-[10px] sm:text-xs leading-tight line-clamp-2">
                        {station.name.split(' ').slice(0, 3).join(' ')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Station Detail Box */}
              <div className="mt-4 p-4 bg-teal-50/50 border border-teal-150/50 rounded-xl min-h-[90px] flex flex-col justify-center">
                <span className="text-xs font-black text-teal-700 uppercase tracking-widest block">
                  Estación Seleccionada: 0{activeStationIdx + 1} — {activeStation.name}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 mt-1 pb-1">
                  {activeStation.desc}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
                  <Check className="h-3 w-3 text-emerald-500" />
                  <span>Soporte completo para silla de ruedas, timbre de paros y grúas de transferencia tácticas.</span>
                </div>
              </div>
            </div>

            {/* Public and Private Transit guidelines */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-md shadow-slate-100/50">
              <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-teal-600" />
                <span>¿Cómo llegar al centro clínico?</span>
              </h3>

              {/* Transit tabs header */}
              <div className="flex border-b border-slate-200 mb-4 overflow-x-auto gap-2">
                {TRANSIT_GUIDE.map((transit, idx) => {
                  const isActive = activeTransitIdx === idx;
                  return (
                    <button
                      key={transit.method}
                      onClick={() => setActiveTransitIdx(idx)}
                      id={`btn-transit-tab-${idx}`}
                      className={`pb-2.5 px-3 whitespace-nowrap text-xs font-bold border-b-2 transition-colors focus:outline-none cursor-pointer ${
                        isActive 
                          ? 'border-teal-500 text-teal-700' 
                          : 'border-transparent text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      {transit.method}
                    </button>
                  );
                })}
              </div>

              {/* Active transit content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTransitIdx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.18 }}
                  className="bg-slate-50 rounded-xl p-4 border border-slate-150 text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold flex items-start gap-3"
                  id="transit-detail-pbox"
                >
                  <div className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600">
                    <Car className="h-4.5 w-4.5" />
                  </div>
                  <p>{TRANSIT_GUIDE[activeTransitIdx].route}</p>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Col 2 (5 cols): Schedules and Physical Coordinates Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full shadow-lg border border-slate-850">
              
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-slate-800 text-teal-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest pl-2.5 pr-3">
                    <Clock className="h-3 w-3 animate-pulse" />
                    <span>CENTRO EN SERVICIO</span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-3">
                    Horarios de Atención
                  </h3>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-semibold">
                    Las asignaciones de horas para terapia se coordinan previamente de forma individualizada para evitar tiempos de espera y aglomeraciones estresantes.
                  </p>
                </div>

                {/* Day-by-Day hours */}
                <div className="space-y-3.5 pt-2">
                  {scheduleHours.map((row) => (
                    <div key={row.day} className="p-4 rounded-2xl bg-slate-850 border border-slate-800 flex items-center gap-4">
                      <div className="h-9 w-9 rounded-xl bg-slate-800 flex items-center justify-center flex-shrink-0 text-teal-400 border border-slate-755">
                        <CalendarRange className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-400 mb-0.5">{row.day}</span>
                        <span className="block text-sm font-extrabold text-white">{row.hours}</span>
                        <span className="block text-[10px] text-teal-400 font-semibold">{row.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coordinates info footer */}
              <div className="mt-8 pt-6 border-t border-slate-800 space-y-3.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-5 w-5 text-teal-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-xs font-extrabold text-slate-300">Dirección Física Completa</span>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      Avenida de la Salud Neurológica, Nº 24<br />
                      Piso 1, Parque Tecnológico Sanitario, Granada, España
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-[10px] sm:text-xs text-amber-300 flex items-start gap-2 leading-relaxed">
                  <AlertCircle className="h-4.5 w-4.5 flex-shrink-0" />
                  <p className="font-bold">
                    <strong>Urgencias Médicas:</strong> Si requiere atención médica inmediata por brotes agudos, asista a su hospital de referencia o llame gratuitamente al 112.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
