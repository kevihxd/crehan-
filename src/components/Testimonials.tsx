import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_TESTIMONIALS } from '../data';
import { Testimonial } from '../types';
import { Star, MessageSquarePlus, CheckCircle2, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  
  // Submit testimonial state
  const [author, setAuthor] = useState('');
  const [relation, setRelation] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Validation
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!author.trim() || !text.trim() || !relation.trim()) {
      setError('Por favor complete todos los campos obligatorios.');
      return;
    }

    const newTestimonial: Testimonial = {
      id: `custom-${Date.now()}`,
      author: author.trim(),
      role: 'Paciente o Familiar',
      relation: relation.trim(),
      rating,
      text: text.trim(),
      date: 'Reciente',
      avatarSeed: author.toLowerCase().slice(0, 3)
    };

    setTestimonials([newTestimonial, ...testimonials]);
    setIsSubmitted(true);
    
    // reset form fields
    setAuthor('');
    setRelation('');
    setRating(5);
    setText('');

    setTimeout(() => {
      setIsSubmitted(false);
      setShowForm(false);
    }, 4500);
  };

  return (
    <section id="testimonios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full">
            Historias de Éxito
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            La Voz de Nuestros Pacientes y Familias
          </h2>
          <p className="text-slate-600 mt-4 text-sm sm:text-base">
            Cada paso adelante es un logro colectivo. Conozca testimonios reales de personas que recuperaron su movilidad, habla y confianza junto a nuestro equipo terapéutico.
          </p>
        </div>

        {/* Action Toggle - Share Story */}
        <div className="flex justify-center mb-10">
          <button
            onClick={() => setShowForm(!showForm)}
            id="btn-toggle-testimonial-form"
            className="flex items-center gap-2 border border-teal-200 bg-teal-50 hover:bg-teal-100/70 text-teal-800 font-bold px-6 py-3 rounded-2xl text-sm transition-all focus:outline-none cursor-pointer"
          >
            <MessageSquarePlus className="h-4.5 w-4.5 text-teal-600" />
            <span>{showForm ? 'Ocultar Formulario de Opinión' : 'Compartir Testimonio de Recuperación'}</span>
          </button>
        </div>

        {/* Sliding form layout */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl mx-auto overflow-hidden bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-8 mb-12 shadow-inner"
              id="testimonial-form-block"
            >
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-teal-500 fill-teal-500" />
                    <span>Comparta su Experiencia Neurológica</span>
                  </h3>
                  
                  {error && (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-100">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="test-author" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                        Su Nombre Completo *
                      </label>
                      <input
                        type="text"
                        id="test-author"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder="Ej. María Sánchez"
                        className="w-full text-xs sm:text-sm bg-white border border-slate-250 rounded-xl px-3.5 py-3 focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="test-relation" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                        Vínculo / Diagnóstico *
                      </label>
                      <input
                        type="text"
                        id="test-relation"
                        value={relation}
                        onChange={(e) => setRelation(e.target.value)}
                        placeholder="Ej. Esposa de paciente con ACV"
                        className="w-full text-xs sm:text-sm bg-white border border-slate-250 rounded-xl px-3.5 py-3 focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                        required
                      />
                    </div>
                  </div>

                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      Calificación General *
                    </label>
                    <div className="flex gap-2 items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          id={`star-btn-${star}`}
                          className="focus:outline-none p-1 cursor-pointer"
                        >
                          <Star className={`h-6 w-6 transition-transform hover:scale-110 ${
                            star <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                          }`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-slate-500 ml-2">
                        {rating} de 5 Estrellas
                      </span>
                    </div>
                  </div>

                  {/* Text box */}
                  <div>
                    <label htmlFor="test-text" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase">
                      Historia del Proceso de Recuperación *
                    </label>
                    <textarea
                      id="test-text"
                      rows={4}
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Relate brevemente los logros conseguidos por el paciente y su experiencia general con el trato y tecnología de nuestro equipo..."
                      className="w-full text-xs sm:text-sm bg-white border border-slate-250 rounded-xl px-3.5 py-3 focus:outline-none focus:border-teal-500 font-medium text-slate-800 leading-relaxed"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-story-btn"
                    className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
                  >
                    Publicar Testimonio
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="h-12 w-12 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black text-slate-800">
                    ¡Gracias por compartir su historia de éxito!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-normal max-w-sm mx-auto font-medium">
                    Su testimonio es de inestimable ayuda para motivar a otras familias que inician hoy su camino de rehabilitación. Su opinión se ha publicado debajo.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((comment) => (
            <motion.div
              layout
              key={comment.id}
              className="bg-slate-50 border border-slate-150 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative shadow-sm hover:translate-y-[-2px] transition-transform"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-teal-100 pointer-events-none" />

              <div>
                {/* Rating layout */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < comment.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Text comment */}
                <p className="text-slate-700 italic font-medium text-xs sm:text-sm leading-relaxed mb-6">
                  "{comment.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-teal-500 text-white font-extrabold flex items-center justify-center text-xs uppercase flex-shrink-0 shadow-sm shadow-teal-100 border border-white">
                  {comment.avatarSeed.slice(0, 2)}
                </div>
                <div>
                  <span className="block font-sans text-sm font-extrabold text-slate-800">
                    {comment.author}
                  </span>
                  <span className="block text-[10px] font-bold text-slate-400">
                    {comment.relation}
                  </span>
                </div>
                <span className="text-[9px] font-bold text-slate-400 ml-auto bg-white px-2 py-0.5 rounded-full border border-slate-100">
                  {comment.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
