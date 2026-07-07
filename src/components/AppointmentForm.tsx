import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIALTIES, SERVICES } from '../data';
import { Appointment, ContactMessage } from '../types';
import { 
  Calendar, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  FolderPlus, 
  Clock, 
  AlertCircle, 
  Bookmark, 
  Trash2 
} from 'lucide-react';

interface AppointmentFormProps {
  preselectedSpecialtyId?: string;
  preselectedServiceId?: string;
  onClearPreselections?: () => void;
}

export default function AppointmentForm({ 
  preselectedSpecialtyId = '', 
  preselectedServiceId = '',
  onClearPreselections
}: AppointmentFormProps) {
  // Booking Form State
  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialtyId, setSpecialtyId] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Mañana (09:00 - 12:00)');
  const [notes, setNotes] = useState('');

  // Submit states
  const [bookingSuccess, setBookingSuccess] = useState<Appointment | null>(null);
  const [validationError, setValidationError] = useState('');

  // Local storage appointments state
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);

  // Contact Message State (Side form)
  const [cntName, setCntName] = useState('');
  const [cntEmail, setCntEmail] = useState('');
  const [cntPhone, setCntPhone] = useState('');
  const [cntSubject, setCntSubject] = useState('');
  const [cntMessage, setCntMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Load existing appointments from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('neurosana_appointments');
      if (saved) {
        setMyAppointments(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Pre-fill fields whenever props change
  useEffect(() => {
    if (preselectedSpecialtyId) {
      setSpecialtyId(preselectedSpecialtyId);
    }
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedSpecialtyId, preselectedServiceId]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!patientName.trim() || !email.trim() || !phone.trim() || !specialtyId || !serviceId || !date) {
      setValidationError('Por favor, rellene todos los campos marcados con asterisco (*).');
      return;
    }

    const newAppointment: Appointment = {
      id: `booking-${Date.now()}`,
      patientName: patientName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      specialtyId,
      serviceId,
      date,
      timeSlot,
      notes: notes.trim(),
      status: 'Confirmada'
    };

    // Save state
    const updated = [newAppointment, ...myAppointments];
    setMyAppointments(updated);
    try {
      localStorage.setItem('neurosana_appointments', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    setBookingSuccess(newAppointment);

    // Reset fields
    setPatientName('');
    setEmail('');
    setPhone('');
    setNotes('');
    if (onClearPreselections) {
      onClearPreselections();
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cntName.trim() || !cntEmail.trim() || !cntMessage.trim()) {
      alert('Por favor complete los campos obligatorios del mensaje.');
      return;
    }

    setContactSuccess(true);
    setCntName('');
    setCntEmail('');
    setCntPhone('');
    setCntSubject('');
    setCntMessage('');

    setTimeout(() => {
      setContactSuccess(false);
    }, 5000);
  };

  const deleteAppointment = (id: string) => {
    const filtered = myAppointments.filter(app => app.id !== id);
    setMyAppointments(filtered);
    try {
      localStorage.setItem('neurosana_appointments', JSON.stringify(filtered));
    } catch (e) {
      console.error(e);
    }
  };

  const getSpecialtyName = (id: string) => {
    return SPECIALTIES.find(s => s.id === id)?.name.split(' (')[0] || id;
  };

  const getServiceName = (id: string) => {
    return SERVICES.find(s => s.id === id)?.name || id;
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-teal-600 font-bold text-xs uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full inline-block">
            Citas de Valoración
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Reserve su Primera Sesión sin Compromiso
          </h2>
          <p className="text-slate-600 mt-4 text-sm sm:text-base">
            Agende en línea o escríbanos sus consultas particulares. Evaluaremos los objetivos de movilidad y marcha del paciente para asignar al terapeuta ideal.
          </p>
        </div>

        {/* Dual layout forms */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Appointment Scheduler (col-span-8) */}
          <div className="lg:col-span-8 bg-slate-50 rounded-3xl border border-slate-200/90 p-5 sm:p-10 shadow-sm relative">
            <AnimatePresence mode="wait">
              {!bookingSuccess ? (
                <motion.div
                  key="form-entry"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="pb-4 border-b border-slate-250">
                    <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
                      <Calendar className="h-5.5 w-5.5 text-teal-600" />
                      <span>Agendador de Consultas en Línea</span>
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      * Indica campos obligatorios. Su cita será confirmada directamente por WhatsApp/Email.
                    </p>
                  </div>

                  {validationError && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-100/80 text-xs font-bold text-rose-700 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    
                    {/* row 1 patient details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-1">
                        <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Nombre del Paciente *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                          <input
                            type="text"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            placeholder="Nombre completo"
                            className="w-full text-xs sm:text-sm bg-white border border-slate-250 pl-10 pr-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                            required
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-1">
                        <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Email de Contacto *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ejemplo@email.com"
                            className="w-full text-xs sm:text-sm bg-white border border-slate-250 pl-10 pr-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                            required
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-1">
                        <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Teléfono de Contacto *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Ej. +34 600000000"
                            className="w-full text-xs sm:text-sm bg-white border border-slate-250 pl-10 pr-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* row 2 selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="select-specialty" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Patología / Especialidad de Interés *
                        </label>
                        <select
                          id="select-specialty"
                          value={specialtyId}
                          onChange={(e) => setSpecialtyId(e.target.value)}
                          className="w-full text-xs sm:text-sm bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-bold text-slate-700 cursor-pointer"
                          required
                        >
                          <option value="">-- Seleccionar Especialidad --</option>
                          {SPECIALTIES.map(s => (
                            <option key={s.id} value={s.id}>{s.name.split(' (')[0]}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="select-service" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Disciplina Terapéutica o Procedimiento *
                        </label>
                        <select
                          id="select-service"
                          value={serviceId}
                          onChange={(e) => setServiceId(e.target.value)}
                          className="w-full text-xs sm:text-sm bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-bold text-slate-700 cursor-pointer"
                          required
                        >
                          <option value="">-- Seleccionar Terapia u Procedimiento --</option>
                          <optgroup label="Servicios Terapéuticos">
                            {SERVICES.filter(sv => sv.category === 'servicio').map(sv => (
                              <option key={sv.id} value={sv.id}>{sv.name}</option>
                            ))}
                          </optgroup>
                          <optgroup label="Procedimientos Clínicos">
                            {SERVICES.filter(sv => sv.category === 'procedimiento').map(sv => (
                              <option key={sv.id} value={sv.id}>{sv.name}</option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    {/* row 3 calendars */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="input-date" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Fecha de Preferencia *
                        </label>
                        <input
                          type="date"
                          id="input-date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full text-xs sm:text-sm bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-bold text-slate-700 cursor-pointer"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="select-timeslot" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                          Preferencia Horaria *
                        </label>
                        <select
                          id="select-timeslot"
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full text-xs sm:text-sm bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-bold text-slate-700 cursor-pointer"
                          required
                        >
                          <option value="Mañana (09:00 - 12:00)">Mañana (09:00 - 12:00)</option>
                          <option value="Mediodía (12:00 - 15:00)">Mediodía (12:00 - 15:00)</option>
                          <option value="Tarde (15:00 - 18:00)">Tarde (15:00 - 18:00)</option>
                          <option value="Tarde-Noche (18:00 - 20:30)">Tarde-Noche (18:00 - 20:30)</option>
                        </select>
                      </div>
                    </div>

                    {/* notes text area */}
                    <div>
                      <label htmlFor="input-notes" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase pl-1">
                        Sintomatología o Comentarios Adicionales (Opcional)
                      </label>
                      <textarea
                        id="input-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Describa brevemente secuelas físicas si lo desea (Ej. Hemiplejía derecha, disfagia leve...)"
                        className="w-full text-xs sm:text-sm bg-white border border-slate-250 rounded-xl px-3.5 py-3 focus:outline-none focus:border-teal-500 font-medium text-slate-800 leading-relaxed"
                      />
                    </div>

                    {/* submit book button */}
                    <button
                      type="submit"
                      id="btn-submit-booking-form"
                      className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer"
                    >
                      Reservar Primera Sesión de Valoración
                    </button>

                  </form>
                </motion.div>
              ) : (
                /* Booking success ticket display */
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 py-4"
                  id="booking-ticket-success"
                >
                  <div className="text-center">
                    <div className="h-14 w-14 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-800">
                      ¡Solicitud de Cita Recibida!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto leading-relaxed">
                      Su solicitud se ha procesado de forma correcta. Nuestro equipo de coordinación clínica se pondrá en contacto con usted por teléfono para validar el historial y confirmar la hora exacta.
                    </p>
                  </div>

                  {/* High Fidelity Ticket details */}
                  <div className="bg-white border-2 border-dashed border-teal-150 rounded-2xl p-6 shadow-inner space-y-4 max-w-md mx-auto">
                    <div className="flex justify-between items-center pb-3 border-b border-slate-100 font-mono text-[10px] font-bold text-slate-400 tracking-wider">
                      <span>FOLIO CLÍNICO</span>
                      <span className="text-teal-600">#NEURO-{Math.floor(1000 + Math.random() * 9000)}</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span className="text-slate-400 uppercase">Paciente:</span>
                        <span className="text-slate-800 text-right">{bookingSuccess.patientName}</span>
                      </div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span className="text-slate-400 uppercase">Especialidad:</span>
                        <span className="text-slate-800 text-right">{getSpecialtyName(bookingSuccess.specialtyId)}</span>
                      </div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span className="text-slate-400 uppercase">Terapia Solicitada:</span>
                        <span className="text-teal-700 text-right font-bold">{getServiceName(bookingSuccess.serviceId)}</span>
                      </div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span className="text-slate-400 uppercase">Fecha:</span>
                        <span className="text-slate-800 text-right">{bookingSuccess.date}</span>
                      </div>
                      <div className="flex justify-between text-xs font-semibold text-slate-700">
                        <span className="text-slate-400 uppercase">Franja de Horas:</span>
                        <span className="text-slate-800 text-right flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          <span>{bookingSuccess.timeSlot.split(' (')[0]}</span>
                        </span>
                      </div>
                    </div>

                    <div className="bg-teal-50 border border-teal-100/50 rounded-xl p-3 text-[10px] sm:text-xs text-teal-700 font-semibold leading-relaxed">
                      <strong>Recomendaciones para el paciente:</strong> Se aconseja asistir la primera valoración acompañado por un familiar de apoyo y traer informes médicos previos (resonancia, epicrisis, etc.).
                    </div>
                  </div>

                  <div className="text-center pt-3">
                    <button
                      onClick={() => setBookingSuccess(null)}
                      id="btn-dismiss-success-ticket"
                      className="text-xs font-extrabold text-teal-600 hover:text-teal-700 transition-colors uppercase tracking-widest bg-teal-50/50 px-5 py-2 rounded-xl focus:outline-none cursor-pointer"
                    >
                      Reservar Otra Cita
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Side Panel (col-span-4) - Contact messages and My bookings board */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Contact Form */}
            <div className="bg-slate-50 border border-slate-200/95 rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-teal-500" />
                <span>¿Dudas o Preguntas?</span>
              </h3>
              
              <p className="text-xs text-slate-500 leading-normal font-semibold">
                Escríbanos sus dudas corporativas o familiares y un terapeuta de enlace responderá en menos de 24 horas hábiles.
              </p>

              {contactSuccess ? (
                <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl text-center space-y-2">
                  <span className="text-teal-600 bg-white h-7 w-7 rounded-full flex items-center justify-center mx-auto text-xs font-bold shadow-sm">✓</span>
                  <span className="block text-xs font-extrabold text-teal-800">¡Mensaje Enviado!</span>
                  <span className="block text-[10px] text-teal-600">Responderemos a la brevedad.</span>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Nombre *"
                      value={cntName}
                      onChange={(e) => setCntName(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email *"
                      value={cntEmail}
                      onChange={(e) => setCntEmail(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="Escriba su mensaje / consulta particular aquí... *"
                      rows={3}
                      value={cntMessage}
                      onChange={(e) => setCntMessage(e.target.value)}
                      className="w-full text-xs bg-white border border-slate-250 px-3.5 py-3 rounded-xl focus:outline-none focus:border-teal-500 font-medium text-slate-800 leading-relaxed"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    id="btn-submit-quick-contact"
                    className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Enviar Consulta
                  </button>
                </form>
              )}
            </div>

            {/* My Active Bookings Panel (Local storage database dashboard) */}
            {myAppointments.length > 0 && (
              <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <FolderPlus className="h-4.5 w-4.5 text-teal-500" />
                  <span>Mis Solicitudes ({myAppointments.length})</span>
                </h3>

                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {myAppointments.map((app) => (
                    <div key={app.id} className="p-3 bg-slate-50 border border-slate-150 rounded-xl relative group">
                      {/* Delete action button */}
                      <button
                        onClick={() => deleteAppointment(app.id)}
                        id={`btn-del-app-${app.id}`}
                        className="absolute top-2.5 right-2 text-slate-300 hover:text-rose-600 p-1 rounded-md hover:bg-slate-150 transition-colors cursor-pointer"
                        title="Cancelar cita"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-1 bg-teal-50/70 border border-teal-100 rounded text-[9px] font-bold text-teal-800 px-1.5 py-0.5 w-fit uppercase mb-1.5">
                        <Bookmark className="h-3 w-3 text-teal-600" />
                        <span>Paciente: {app.patientName}</span>
                      </div>

                      <span className="block text-xs font-bold text-slate-800 truncate pr-6">
                        {getServiceName(app.serviceId)}
                      </span>
                      
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1 font-semibold">
                        <span>{app.date}</span>
                        <span>•</span>
                        <span>{app.timeSlot.split(' (')[0]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
