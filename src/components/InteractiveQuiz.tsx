import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUIZ_QUESTIONS, SERVICES } from '../data';
import { Brain, ArrowRight, RotateCcw, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

interface InteractiveQuizProps {
  onSuggestAppointment: (suggestedServiceId: string) => void;
}

export default function InteractiveQuiz({ onSuggestAppointment }: InteractiveQuizProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scores, setScores] = useState<Record<string, number>>({
    fisioterapia: 0,
    'terapia-ocupacional': 0,
    logopedia: 0,
    neuropsicologia: 0,
    neurotecnologia: 0
  });
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const handleOptionSelect = (scoreWeight: Record<string, number>) => {
    // Accumulate scores
    const newScores = { ...scores };
    Object.entries(scoreWeight).forEach(([key, val]) => {
      if (typeof newScores[key] === 'number') {
        newScores[key] += val;
      } else {
        newScores[key] = val;
      }
    });
    setScores(newScores);

    // Go to next step
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScores({
      fisioterapia: 0,
      'terapia-ocupacional': 0,
      logopedia: 0,
      neuropsicologia: 0,
      neurotecnologia: 0
    });
    setIsFinished(false);
  };

  // Compute recommendation
  const getTopService = () => {
    let topId = 'fisioterapia';
    let maxVal = -1;
    Object.entries(scores).forEach(([id, val]) => {
      const scoreValue = val as number;
      if (scoreValue > maxVal) {
        maxVal = scoreValue;
        topId = id;
      }
    });

    const matchedService = SERVICES.find(s => s.id === topId) || SERVICES[0];
    return { id: topId, service: matchedService, score: maxVal };
  };

  const topChoice = getTopService();

  return (
    <section id="orientacion" className="py-20 bg-slate-50 border-b border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header decoration */}
        <div className="text-center mb-12">
          <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full inline-block">
            Asesor de Síntomas Inteligente
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Encuentre el Plan de Terapia Adecuado
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-xl mx-auto">
            Responda 5 breves preguntas sobre el estado clínico del paciente para determinar la disciplina terapéutica prioritaria de manera preliminar.
          </p>
        </div>

        {/* Wizard Box */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-100/50 overflow-hidden min-h-[420px] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.22 }}
                className="p-6 sm:p-10 space-y-6"
              >
                {/* Step indicators */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-teal-600 uppercase tracking-widest">
                    <HelpCircle className="h-4 w-4" />
                    <span>Evaluación Preliminar</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    Pregunta {currentStep + 1} de {QUIZ_QUESTIONS.length}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-teal-500 h-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight leading-snug">
                  {QUIZ_QUESTIONS[currentStep].question}
                </h3>

                {/* Options list */}
                <div className="space-y-3 pt-2">
                  {QUIZ_QUESTIONS[currentStep].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleOptionSelect(option.score)}
                      id={`quiz-step-${currentStep}-opt-${index}`}
                      className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-teal-400 hover:bg-teal-50/20 transition-all font-medium text-slate-700 text-xs sm:text-sm hover:text-teal-800 flex items-center justify-between group focus:outline-none cursor-pointer"
                    >
                      <span className="pr-4 leading-normal">{option.text}</span>
                      <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Finish Screen showing therapeutic profile */
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-10 space-y-6"
              >
                {/* Success Title */}
                <div className="text-center pb-2 border-b border-slate-100">
                  <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 leading-tight">
                    Análisis Completado con Éxito
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    Sugerencia orientativa basada en la sintomatología descrita.
                  </p>
                </div>

                {/* Recommendation presentation */}
                <div className="bg-gradient-to-br from-slate-50 to-teal-50/30 border border-slate-150 p-6 rounded-2xl">
                  <span className="text-[10px] uppercase font-black text-teal-600 tracking-widest block">
                    Disciplina Altamente Recomendada
                  </span>
                  
                  <h4 className="text-lg sm:text-xl font-bold text-slate-800 mt-1">
                    {topChoice.service.name}
                  </h4>
                  
                  <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                    {topChoice.service.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                      Beneficios Directos Esperados:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-semibold">
                      {topChoice.service.benefits.slice(0, 2).map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-teal-600 flex-shrink-0">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100/40 text-xs text-slate-600 leading-relaxed font-semibold">
                  <strong>Aviso Clínico Obligatorio:</strong> Esta evaluación clínica actúa de sugerencia de orientación preliminar informativa. No reemplaza un diagnóstico médico neurológico formal, el cual es completado con precisión por nuestro equipo de fisiatras y neurólogos en la primera cita presencial.
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4">
                  <button
                    onClick={resetQuiz}
                    id="btn-restart-quiz"
                    className="flex items-center gap-1.5 text-xs font-extrabold text-slate-500 hover:text-slate-800 transition-colors py-2 focus:outline-none cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Volver a Responder</span>
                  </button>

                  <button
                    onClick={() => onSuggestAppointment(topChoice.id)}
                    id="btn-quiz-take-appointment"
                    className="w-full sm:w-auto bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm shadow-md shadow-teal-500/10 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <span>Solicitar Valoración para {topChoice.service.name.split(' ')[0]}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
