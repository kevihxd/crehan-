import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, HeartPulse, Sparkles, Brain, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const neuralNodes = [
    { id: 'movilidad', label: 'Motricidad', x: '25%', y: '30%', color: 'bg-teal-400', desc: 'Reeducación del movimiento y la marcha.' },
    { id: 'comunicacion', label: 'Lenguaje', x: '75%', y: '35%', color: 'bg-indigo-400', desc: 'Rehabilitación del habla y comprensión.' },
    { id: 'autonomia', label: 'Autonomía', x: '50%', y: '65%', color: 'bg-amber-400', desc: 'Destrezas ocupacionales de precisión.' },
    { id: 'cognicion', label: 'Cognición', x: '45%', y: '20%', color: 'bg-cyan-400', desc: 'Estimulación de la memoria y la atención.' },
    { id: 'deglucion', label: 'Deglución', x: '20%', y: '60%', color: 'bg-pink-400', desc: 'Tratamientos seguros de disfagia.' }
  ];

  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-teal-50/40 via-white to-white pt-10 pb-16 md:py-24">
      {/* Background ambient glow shapes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Col 1: Text Credentials */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-100/80 px-4 py-1.5 rounded-full text-xs font-bold text-teal-800 shadow-sm">
              <Award className="h-4 w-4 text-teal-600" />
              <span>Centro Clínico Homologado de Alta Especialización</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Centro de Rehabilitación Neurológica{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-600">
                C.REHA.N
              </span>
            </h1>

            <p className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl">
              Médicos especialistas de primer nivel dedicados de forma transversal y coordinada a la estimulación neuronal, motriz y cognitiva en adultos y niños:
            </p>

            {/* Medical specialists tags */}
            <div className="flex flex-wrap gap-2 pb-3">
              {['Foniatras', 'Neurólogos Infantiles', 'Fisiatras', 'Psicólogos', 'Pediatras', 'Neurólogos'].map((role) => (
                <span key={role} className="bg-slate-100 hover:bg-teal-50 border border-slate-200 hover:border-teal-200/60 text-slate-700 hover:text-teal-800 font-extrabold px-3.5 py-2 rounded-xl text-xs transition-all shadow-sm">
                  {role}
                </span>
              ))}
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-2 pb-4">
              <div className="flex items-start gap-2.5">
                <div className="bg-teal-50 p-2 rounded-lg text-teal-600 mt-1">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-slate-800">100%</span>
                  <span className="block text-xs font-semibold text-slate-500">Terapia Adaptada</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600 mt-1">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-slate-800">15+</span>
                  <span className="block text-xs font-semibold text-slate-500">Años Expertos</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                <div className="bg-amber-50 p-2 rounded-lg text-amber-600 mt-1">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-2xl font-extrabold text-slate-800">Vanguardia</span>
                  <span className="block text-xs font-semibold text-slate-500">Robótica y VR</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center pt-2">
              <button
                onClick={() => onNavigate('contacto')}
                id="hero-book-cta"
                className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white text-base font-bold py-4 px-8 rounded-xl shadow-lg shadow-teal-500/20 active:scale-[0.98] transition-all text-center cursor-pointer"
              >
                Solicitar Primera Consulta Gratis
              </button>
              <button
                onClick={() => onNavigate('orientacion')}
                id="hero-quiz-cta"
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 text-base font-bold py-4 px-7 rounded-xl transition-colors text-center cursor-pointer flex items-center justify-center gap-2"
              >
                <Brain className="h-5 w-5 text-teal-500" />
                <span>¿Qué terapia necesito?</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-500 font-medium pt-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
              <span>Incluye la consulta inicial de diagnóstico físico realizada por un neurólogo experto.</span>
            </div>
          </motion.div>

          {/* Col 2: High-interaction Canvas Graphic representing Active Connection map */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-100/80 relative">
              <div className="absolute top-4 left-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                  Simulador de Neuroplasticidad
                </span>
              </div>

              {/* Neural interactive stage */}
              <div className="h-72 sm:h-80 w-full bg-slate-950 rounded-2xl relative overflow-hidden mt-2 border border-slate-900">
                
                {/* SVG Connections */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <g stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.12" fill="none">
                    {/* Interconnection paths */}
                    <path d="M 25,30 Q 35,25 45,20" />
                    <path d="M 45,20 Q 60,27 75,35" />
                    <path d="M 25,30 Q 37,47 50,65" />
                    <path d="M 50,65 Q 62,50 75,35" />
                    <path d="M 20,60 Q 35,62 50,65" />
                    <path d="M 20,60 Q 22,45 25,30" />
                    <path d="M 45,20 Q 47,42 50,65" />
                  </g>

                  {/* Active firing animation lines */}
                  <g stroke="#14b8a6" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7">
                    <line x1="25%" y1="30%" x2="45%" y2="20%" strokeDasharray="5,10">
                      <animate attributeName="strokeDashoffset" values="40;0" dur="4s" repeatCount="indefinite" />
                    </line>
                    <line x1="45%" y1="20%" x2="75%" y2="35%" strokeDasharray="5,10">
                      <animate attributeName="strokeDashoffset" values="30;0" dur="3s" repeatCount="indefinite" />
                    </line>
                    <line x1="50%" y1="65%" x2="25%" y2="30%" strokeDasharray="5,15">
                      <animate attributeName="strokeDashoffset" values="50;0" dur="5s" repeatCount="indefinite" />
                    </line>
                    <line x1="20%" y1="60%" x2="50%" y2="65%" strokeDasharray="5,10">
                      <animate attributeName="strokeDashoffset" values="30;0" dur="2.5s" repeatCount="indefinite" />
                    </line>
                  </g>
                </svg>

                {/* Nodes markers */}
                {neuralNodes.map((node) => {
                  const isHovered = hoveredNode === node.id;
                  return (
                    <button
                      key={node.id}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      onClick={() => setHoveredNode(node.id)}
                      style={{ left: node.x, top: node.y }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none z-10 group"
                      aria-label={`Nodo de ${node.label}`}
                    >
                      {/* Outer pulse circle */}
                      <span className={`absolute -inset-4 rounded-full opacity-0 group-hover:opacity-100 transition-all ${node.color} blur-[5px]`} />
                      <span className={`absolute -inset-3 rounded-full animate-ping opacity-45 duration-1000 ${node.color}`} />
                      
                      {/* Core node */}
                      <div className={`h-8 w-8 rounded-full border-2 border-white flex items-center justify-center shadow-lg transition-transform text-white ${node.color} group-hover:scale-125 cursor-pointer`}>
                        <Brain className="h-4 w-4" />
                      </div>
                      
                      {/* Hover Pill Label */}
                      <span className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 border border-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-lg pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
                        {node.label}
                      </span>
                    </button>
                  );
                })}

                {/* Grid Scan Line Effect */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-teal-500/30 shadow-lg pointer-events-none active-scanner animate-pulse" />
              </div>

              {/* Explanatory helper box of selected node */}
              <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-100 min-h-[96px] flex flex-col justify-center">
                {hoveredNode ? (
                  <div>
                    <span className="text-xs font-extrabold text-teal-600 block uppercase tracking-wider">
                      Reconexión: {neuralNodes.find(n => n.id === hoveredNode)?.label}
                    </span>
                    <p className="text-sm font-semibold text-slate-800 mt-1">
                      {neuralNodes.find(n => n.id === hoveredNode)?.desc}
                    </p>
                    <span className="text-[10px] font-medium text-slate-400 block mt-1">
                      Las sinapsis del paciente se estimulan de forma masiva en terapia orientada a la tarea.
                    </span>
                  </div>
                ) : (
                  <div className="text-center text-slate-400">
                    <p className="text-sm font-medium">
                      Pasa el cursor o presiona los núcleos cerebrales arriba para ver cómo se estructuran las áreas de rehabilitación activa.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
