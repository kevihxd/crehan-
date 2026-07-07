import { Specialty, Service, Testimonial, QuizQuestion } from './types';

export const SPECIALTIES: Specialty[] = [
  // 1. Médicas (Especialistas del Centro)
  {
    id: 'fisiatras',
    name: 'Fisiatras (Medicina Física y Rehabilitación)',
    shortDesc: 'Médicos especialistas líderes en diseñar el plan de recuperación motriz, biomecánica y manejo de espasticidad.',
    fullDesc: 'Los médicos fisiatras coordinan el equipo terapéutico interdisciplinar de C.REHA.N. Evalúan el daño motor del paciente, estructuran los ciclos de intensidad, realizan infiltraciones de PRP y prescriben agentes físicos avanzados como ondas de choque.',
    symptoms: [
      'Dolores musculares y articulares crónicos refractarios',
      'Aumento severo del tono muscular y espasticidad refleja',
      'Poco rango de movimiento pasivo tras encamamiento',
      'Necesidad de certificación de aptitud para marcha robótica'
    ],
    approaches: [
      'Infiltraciones ecoguiadas con plasma rico en plaquetas (PRP)',
      'Diseño y supervisión médica de programas personalizados',
      'Pauta y seguimiento de presoterapia y ondas de choque',
      'Prescripción de ayudas técnicas y férulas adaptativas'
    ],
    iconName: 'ShieldAlert',
    category: 'medica'
  },
  {
    id: 'neurologos-infantiles',
    name: 'Neurólogos Infantiles (Neuropediatría)',
    shortDesc: 'Dedicados a diagnosticar, guiar y tratar patologías del neurodesarrollo o daño cerebral adquirido infantil.',
    fullDesc: 'Nuestros neurólogos infantiles atienden a bebés y niños con desafíos motores o madurativos de origen congénito o perinatal. Aprovechan al máximo la plasticidad cerebral de los primeros años de vida pautando intervenciones integrales.',
    symptoms: [
      'Parálisis cerebral infantil o retrasos motores tempranos',
      'Retraso marcado en hitos madurativos (gatear, sentarse)',
      'Espasticidad, rigidez o flacidez muscular infantil',
      'Dificultades psicomotoras y del espectro verbal precoz'
    ],
    approaches: [
      'Diagnóstico fino y mapeo neurológico pediátrico',
      'Pautas farmacológicas moduladoras para la espasticidad',
      'Coordinación con pediatras del desarrollo e integradores',
      'Mapeo continuado de respuesta cortical infantil'
    ],
    iconName: 'Baby',
    category: 'medica'
  },
  {
    id: 'foniatras',
    name: 'Foniatras (Medicina de la Comunicación y Voz)',
    shortDesc: 'A cargo de diagnosticar y tratar trastornos complejos del habla, lenguaje, audición y deglución (disfagia).',
    fullDesc: 'Los foniatras son médicos especialistas enfocados en restablecer la deglución segura y la comunicación fluida del paciente tras un daño cerebral. Valoran la laringe, cuerdas vocales y faringe para erradicar riesgos de aspiración pulmonar.',
    symptoms: [
      'Dificultades y atragantamientos al comer o beber (disfagia)',
      'Disartria o incapacidad física para articular palabras',
      'Trastornos graves de la voz y afonía post-ictus',
      'Alteraciones clínicas en la comprensión y acústica vocal'
    ],
    approaches: [
      'Manejo de nasofaringolaringoscopia de alta definición',
      'Entrenamiento de la fuerza y coordinación faríngea',
      'Ajuste clínico de texturas y consistencias nutricionales',
      'Prescripción de sesiones logopédicas focalizadas'
    ],
    iconName: 'Activity',
    category: 'medica'
  },
  {
    id: 'psicologos',
    name: 'Psicólogos Clínicos',
    shortDesc: 'Psicoterapia conductual y soporte emocional interactivo para el paciente y familiares cuidadores.',
    fullDesc: 'La salud mental es vital para sostener la rehabilitación. Nuestros psicólogos clínicos y conductuales diagnostican los cambios cognitivos tras lesiones y ofrecen herramientas para combatir la ansiedad, depresión y duelo funcional.',
    symptoms: [
      'Ansiedad, apatía, irritabilidad o depresión post-lesión',
      'Baja tolerancia a la frustración durante ejercicios de terapia',
      'Dificultad de aceptación psicológica de la discapacidad',
      'Síndrome del cuidador quemado y desgaste familiar crónico'
    ],
    approaches: [
      'Psicoterapia cognitiva-conductual individual adaptada',
      'Soporte emocional interactivo y manejo del duelo general',
      'Talleres presenciales y online psicoeducativos para familiares',
      'Modulación de conductas disruptivas y manejo del estrés'
    ],
    iconName: 'HeartHandshake',
    category: 'medica'
  },
  {
    id: 'pediatras',
    name: 'Pediatras',
    shortDesc: 'Supervisión constante de la salud física, curva de nutrición y desarrollo pediátrico general.',
    fullDesc: 'El pediatra en C.REHA.N aporta un seguimiento preventivo cercano para asegurar que el desgaste metabólico de las terapias intensivas sea compatible con un crecimiento biológico, endocrino y general saludable.',
    symptoms: [
      'Control del crecimiento antropométrico en niños con inmovilidad',
      'Problemas respiratorios u óticos recurrentes en edad infantil',
      'Requerimientos específicos de alimentación o disfagia infantil',
      'Necesidad de pautas de vacunación u orgánica infantil integral'
    ],
    approaches: [
      'Chequeos físicos rutinarios del menor en neurorrehabilitación',
      'Orientación dietética personalizada con alta densidad nutricional',
      'Programación preventiva de complicaciones osteoarticulares',
      'Interconsulta directa con neuropediatras y terapeutas'
    ],
    iconName: 'Baby',
    category: 'medica'
  },
  {
    id: 'neurologos',
    name: 'Neurólogos (Neurología de Adultos)',
    shortDesc: 'Diagnóstico fino, control farmacológico preventivo y monitorización de lesiones cerebrales y medulares.',
    fullDesc: 'Nuestros neurólogos clínicos lideran el seguimiento y modulación médica de procesos vasculares (ictus), enfermedades desmielinizantes, Parkinson y epilepsia, ajustando tratamientos de precisión que allanan el camino terapéutico de soporte.',
    symptoms: [
      'Secuelas de eventos cerebrovasculares agudos (Ictus / ACV)',
      'Temblores y rigidez muscular de avance neurodegenerativo',
      'Pérdidas repentinas de fuerza muscular o sensibilidad focal',
      'Mareos, desorientación espacial recurrente o migraña severa'
    ],
    approaches: [
      'Revisión minuciosa de estudios de imagen (RMN, TAC)',
      'Prescripción inteligente y modulación farmacológica activa',
      'Mapeo de conducción bioeléctrica periférica y cortical',
      'Prevención activa de recurrencia de ictus u otros eventos vascular'
    ],
    iconName: 'Activity',
    category: 'medica'
  },

  // 2. Patologías (Áreas de Abordaje Clínico)
  {
    id: 'acv',
    name: 'Accidentes Cerebrovasculares (Ictus / ACV)',
    shortDesc: 'Rehabilitación integral post-ictus de forma temprana para recuperar movilidad, habla y autonomía.',
    fullDesc: 'La rehabilitación tras un accidente cerebrovascular (ACV) es crucial en los primeros meses. Nuestro enfoque interdisciplinar persigue reactivar la plasticidad neuronal perdida a través de terapias intensivas coordinadas de movimiento y habla.',
    symptoms: [
      'Pérdida de movilidad en un hemicuerpo (hemiplejía o hemiparesia)',
      'Dificultad para expresarse o comprender el lenguaje (afasia)',
      'Asimetría facial y debilidad general repentina',
      'Problemas de equilibrio e inestabilidad al caminar',
      'Dificultad para deglutir alimentos de forma segura (disfagia)'
    ],
    approaches: [
      'Terapia de movimiento inducido por restricción (CIMT)',
      'Estimulación cognitiva focalizada y terapia del habla diaria',
      'Entrenamiento de reeducación de la marcha con soporte parcial de peso',
      'Facilitación neuromuscular propioceptiva (FNP)'
    ],
    iconName: 'Activity',
    category: 'patologia'
  },
  {
    id: 'parkinson',
    name: 'Enfermedad de Parkinson',
    shortDesc: 'Terapias motoras continuadas para mitigar la rigidez, temblor y mejorar la estabilidad.',
    fullDesc: 'Abordaje terapéutico enfocado en mantener la funcionalidad muscular, evitar el sedentarismo y aplicar estrategias de compensación cognitiva y motora para retrasar la progresión de los síntomas.',
    symptoms: [
      'Temblor en reposo en manos, brazos o piernas',
      'Rigidez muscular dolorosa de extremidades o tronco',
      'Lentitud de movimientos voluntarios (bradicinesia)',
      'Inestabilidad postural y riesgo incrementado de caídas',
      'Pérdida de la expresividad facial e hipofonía (voz baja)'
    ],
    approaches: [
      'Programa intensivo de amplitud de movimiento (LSVT BIG)',
      'Ejercicios rítmicos auditivos para combatir los bloqueos de marcha (freezing)',
      'Entrenamiento específico de la motricidad fina y manipulación',
      'Intervenciones de estimulación cognitiva preventiva'
    ],
    iconName: 'Dribbble',
    category: 'patologia'
  },
  {
    id: 'em',
    name: 'Esclerosis Múltiple (EM)',
    shortDesc: 'Mantenimiento preventivo, manejo de la fatiga, el equilibrio y la fuerza muscular.',
    fullDesc: 'La esclerosis múltiple cursa de forma variable. Nos enfocamos en el manejo personalizado de la fatiga crónica, el control de la espasticidad y el fortalecimiento sistemático para maximizar la calidad de vida entre brotes.',
    symptoms: [
      'Fatiga debilitante desproporcionada',
      'Espasticidad o rigidez involuntaria en las piernas',
      'Pérdida de coordinación y alteración de la sensibilidad',
      'Debilidad muscular generalizada o espasmos dolorosos',
      'Alteraciones visuales transitorias y desorientación espacial'
    ],
    approaches: [
      'Terapia física acuática controlada y estiramientos selectivos',
      'Terapia ocupacional para conservación de energía y ergonomía diaria',
      'Manejo robótico y propioceptivo de las piernas',
      'Apoyo psicológico y de manejo emocional'
    ],
    iconName: 'HeartHandshake',
    category: 'patologia'
  },
  {
    id: 'neuro-pediatria',
    name: 'Neurorehabilitación Infantil (Pediatría)',
    shortDesc: 'Atención especializada para niños con parálisis cerebral, retraso motor o trastornos del neurodesarrollo.',
    fullDesc: 'Guiamos el desarrollo del niño mediante el juego y terapias lúdicas especializadas. Creemos en la neuroplasticidad del cerebro infantil en crecimiento y el papel indispensable de la familia en el tratamiento residencial.',
    symptoms: [
      'Dificultad para alcanzar hitos de desarrollo motor (gatear, sentarse, caminar)',
      'Parálisis cerebral infantil de origen prenatal o perinatal',
      'Altas o bajas tensiones musculares (hipotonía o hipertonía)',
      'Trastornos de la coordinación motora global o manipulación fina',
      'Trastornos de la comunicación verbal y no verbal precoz'
    ],
    approaches: [
      'Concepto Bobath pediátrico e integración sensorial avanzada',
      'Terapia de juego clínico interactivo y realidad virtual lúdica',
      'Escuelita de deglución para alimentación segura infantil',
      'Asesoramiento e integración escolar y familiar terapéutica'
    ],
    iconName: 'Baby',
    category: 'patologia'
  },
  {
    id: 'lesiones',
    name: 'Daño Cerebral Adquirido y Lesiones Medulares',
    shortDesc: 'Readaptación neuromuscular profunda tras traumatismos craneales o afecciones de médula espinal.',
    fullDesc: 'Un accidente provoca cambios metabólicos drásticos. Trabajamos la máxima recuperación de la autonomía a través de la reeducación robótica, el fortalecimiento segmentario y la reincorporación al hogar o entorno laboral.',
    symptoms: [
      'Pérdida parcial o total de la movilidad en piernas (paraplejía) o cuatro extremidades (tetraplejía)',
      'Problemas cognitivos (pérdida de memoria a corto plazo, impulsividad)',
      'Alteraciones emocionales notables posteriores al trauma',
      'Espasmos, dolor neuropático e hiposensibilidad corporal',
      'Incontinencia o pérdida del control vegetativo normal'
    ],
    approaches: [
      'Reeducación intensiva de la marcha con exoesqueletos y guías físicas',
      'Entrenamiento riguroso en transferencias y uso autónomo de silla de ruedas',
      'Terapia de estimulación de destrezas ejecutivas y atención',
      'Talleres de reinserción sociolaboral y autonomía en el hogar'
    ],
    iconName: 'ShieldAlert',
    category: 'patologia'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'fisioterapia',
    name: 'Fisioterapia Neurológica y del Aparato Locomotor',
    description: 'Reeducación motora avanzada y neurofacilitación propioceptiva adaptada. Diseñada para recuperar movilidad, estabilidad, fuerza muscular, equilibrio estático/dinámico y readiestrar la marcha.',
    duration: '60 Minutos por Sesión',
    specialists: ['Fisioterapeuta Neuromuscular Senior', 'Especialista en Reeducación de Marcha'],
    benefits: [
      'Acentuada disminución de la espasticidad y rigidez muscular',
      'Reeducación activa de la deambulación y el equilibrio',
      'Aumento drástico de la fuerza de sostén articular',
      'Prevención activa de caídas e inestabilidad postural'
    ],
    intensity: 'Alta',
    iconName: 'Accessibility',
    category: 'servicio'
  },
  {
    id: 'terapia-ocupacional',
    name: 'Terapia Ocupacional Neurológica',
    description: 'Orientada a capacitar al paciente para realizar de forma independiente las actividades cotidianas (alimentación, vestido, aseo). Aborda la motricidad fina, destreza manual y adaptaciones.',
    duration: '60 Minutos por Sesión',
    specialists: ['Terapeuta Ocupacional certificado en Bobath', 'Especialista en Adaptación del Entorno'],
    benefits: [
      'Máxima independencia en el cuidado diario en el propio hogar',
      'Recuperación funcional y prensión del miembro superior afectado',
      'Diseño personalizado de ayudas técnicas y adaptaciones del hogar',
      'Entrenamiento avanzado de motricidad fina y agarre funcional'
    ],
    intensity: 'Media',
    iconName: 'Sparkles',
    category: 'servicio'
  },
  {
    id: 'logopedia',
    name: 'Terapia del Lenguaje (Logopedia)',
    description: 'Diagnóstico e intervención de trastornos de la comunicación, articulación vocal, afonía y dificultades graves de deglución (disfagia). Asegura una vía respiratoria libre.',
    duration: '45 Minutos por Sesión',
    specialists: ['Terapeuta del Lenguaje Clínico', 'Logopeda especialista en Disfagia Orofacial'],
    benefits: [
      'Recuperación de la comunicación verbal comprensiva y expresiva',
      'Mitigación drástica del riesgo de aspiración al comer o beber',
      'Optimización del volumen y claridad en el habla cotidiana',
      'Rehabilitación de la musculatura orofacial implicada'
    ],
    intensity: 'Media',
    iconName: 'Mic',
    category: 'servicio'
  },
  {
    id: 'neuropsicologia',
    name: 'Psicoterapia Conductual',
    description: 'Enfoque terapéutico cognitivo-conductual dirigido a la modulación de conductas alteradas, manejo de ansiedad, depresión reactiva, duelo funcional y soporte emocional interactivo al paciente y sus familiares.',
    duration: '50 Minutos por Sesión',
    specialists: ['Psicoterapeuta Clínico de Enlace', 'Neuropsicólogo Conductual Coordinador'],
    benefits: [
      'Gestión emocional saludable frente a la pérdida funcional',
      'Reducción de conductas impulsivas, apáticas o agresivas',
      'Entrenamiento de habilidades cognitivas de resolución de problemas',
      'Soporte psicosocial constante para familiares e integradores'
    ],
    intensity: 'Baja',
    iconName: 'BrainCircuit',
    category: 'servicio'
  },
  {
    id: 'electromiografia',
    name: 'Electromiografía Clínica (EMG)',
    description: 'Estudio de conducción nerviosa y registro eléctrico de la actividad muscular de precisión, fundamental para diagnosticar radiculopatías, miopatías, túnel carpiano y distrofias musculares.',
    duration: '40 Minutos por Prueba',
    specialists: ['Médico Fisiatra-Neurofisiólogo', 'Especialista en Conducción Nerviosa'],
    benefits: [
      'Diagnóstico altamente específico de afecciones motoras y nerviosas',
      'Localización exacta de lesiones en nervios periféricos',
      'Determinación objetiva de la gravedad del compromiso muscular',
      'Establecimiento de una base objetiva para el plan de fisioterapia'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'servicio'
  },
  {
    id: 'plasma-rico',
    name: 'Plasma Rico en Plaquetas (PRP) en Rodilla y Cara',
    description: 'Inyección intraarticular y dermoestimulante de plasma autólogo enriquecido con altas concentraciones de factores de crecimiento obtenidos de la propia sangre, promoviendo regeneración tisular acelera.',
    duration: '60 Minutos por Sesión',
    specialists: ['Médico Fisiatra Especializado', 'Enfermero de Apoyo Hematológico'],
    benefits: [
      'Intensa estimulación de la regeneración del cartílago articular en rodilla',
      'Alivio significativo del dolor crónico por gonartrosis',
      'Revitalización profunda, elasticidad y bioestimulación dermo-facial',
      'Tratamiento autólogo y de la máxima biocompatibilidad'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'servicio'
  },
  {
    id: 'ecos-todo-tipo',
    name: 'Ecografías de Todo Tipo (Ecos Especializados)',
    description: 'Diagnóstico ecográfico de alta resolución mediante ultrasonido seguro. Evaluación muscular, articular, de tejidos blandos y organografía para guiar procedimientos terapéuticos in situ.',
    duration: '30 Minutos por Diagnóstico',
    specialists: ['Médico Radiólogo Ecografista', 'Sonografista Certificado Senior'],
    benefits: [
      'Captación precisa de patologías en tiempo real sin radiación',
      'Posibilidad de guiar infiltraciones clínicas con precisión milimétrica',
      'Examen indoloro, totalmente seguro e inocuo',
      'Informes clínicos inmediatos para acelerar los protocolos'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'servicio'
  },
  {
    id: 'neurotecnologia',
    name: 'Neurotecnología y Rehabilitación Robótica',
    description: 'Uso de sistemas de computación de vanguardia, realidad virtual adaptada, exoesqueletos y biofeedback continuo para multiplicar el número de repeticiones motoras necesarias para la plasticidad cerebral.',
    duration: '45 Minutos por Sesión',
    specialists: ['Ingeniero Biomédico', 'Fisioterapeuta experto en Robótica'],
    benefits: [
      'Retroalimentación neurológica visual que acelera el aprendizaje',
      'Hasta el triple de repeticiones lúdicas por sesión',
      'Entrenamiento inmersivo de alta motivación para el paciente',
      'Medición digital exacta del grado de fuerza y resistencia'
    ],
    intensity: 'Alta',
    iconName: 'Cpu',
    category: 'servicio'
  },
  
  // PROCEDIMIENTOS (category: 'procedimiento')
  {
    id: 'electroencefalograma',
    name: 'Electroencefalograma (EEG)',
    description: 'Registro continuo de la actividad bioeléctrica cerebral mediante electrodos de contacto. Esencial en el diagnóstico de epilepsia, trastornos cognitivos y del sueño.',
    duration: '45 Minutos',
    specialists: ['Técnico en Neurofisiología', 'Neurólogo de Enlace Consultor'],
    benefits: [
      'Detección precisa de focos epilépticos u ondas cerebrales lentas',
      'Estudio objetivo y no invasivo del estado del tejido neurológico',
      'Diagnóstico definitivo en alteraciones episódicas de consciencia'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'electrocardiograma',
    name: 'Electrocardiograma (ECG)',
    description: 'Registro rápido e inocuo de las variaciones eléctricas del miocardio. Fundamental para certificar la seguridad cardiaca previa al entrenamiento robótico o fisioterapia intensiva.',
    duration: '15 Minutos',
    specialists: ['Enfermero Clínico', 'Médico Fisiatra Reevaluador'],
    benefits: [
      'Identificación inmediata de arritmias, isquemias o hipertrofias',
      'Garantía total de seguridad antes de terapias de alta carga',
      'Examen ultra-rápido de cribado cardiovascular básico'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'ecografia-general',
    name: 'Ecografía General',
    description: 'Exploración multiorgánica por ultrasonido (abdominal, renal, tiroidea, partes blandas) para descarte de patologías viscerales o inflamaciones agudas de tejidos blandos.',
    duration: '20 Minutos',
    specialists: ['Médico General Ecografista', 'Especialista en Diagnóstico'],
    benefits: [
      'Evaluación estructural inmediata de órganos internos',
      'Inexistencia de radiación o efectos secundarios nocivos',
      'Detección precoz de quistes, derrames o inflamaciones locales'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'ecografia-doppler',
    name: 'Ecografía Doppler',
    description: 'Estudio ecográfico dinámico que evalúa la velocidad y dirección del flujo sanguíneo a través de vasos de mediano y gran calibre en extremidades o cuello (carótidas).',
    duration: '30 Minutos',
    specialists: ['Médico Experto en Vascular', 'Ecografista Neuromuscular'],
    benefits: [
      'Descarte de trombosis venosa profunda (TVP) en pacientes inmovilizados',
      'Evaluación de la perfusión sanguínea hacia el encéfalo',
      'Prevención avanzada de eventos cerebrovasculares secundarios'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'ecografia-transcraneal',
    name: 'Ecografía Transcraneal',
    description: 'Procedimiento ecográfico específico que emplea la ventana ósea del cráneo para estudiar de forma segura el flujo arterial intrínseco del polígono de Willis y parénquima cerebral.',
    duration: '35 Minutos',
    specialists: ['Neurólogo especialista en Hemodinámica', 'Técnico de Diagnóstico'],
    benefits: [
      'Evaluación inmediata del vasoespasmo o estenosis cerebral arterial',
      'Monitorización directa de la autorregulación hemodinámica cerebral',
      'Procedimiento portátil de máxima utilidad preventiva'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'emisiones-otoacusticas',
    name: 'Emisiones Otoacústicas (EOA)',
    description: 'Diagnóstico objetivo de la función coclear mediante la captura del sonido emitido por las células ciliadas externas del oído interno en respuesta a estímulos acústicos.',
    duration: '20 Minutos',
    specialists: ['Audiólogo Clínico', 'Logopeda especialista en Oído e Infantil'],
    benefits: [
      'Evaluación audiológica 100% objetiva independiente del habla del paciente',
      'Detección neonatal y pediátrica temprana de deficiencia auditiva',
      'Diagnóstico no invasivo, indoloro y sin participación voluntaria exigida'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'potenciales-evocados',
    name: 'Potenciales Evocados Visuales y Auditivos (PEV / PEA)',
    description: 'Medición de las respuestas eléctricas corticales ante estímulos visuales (pantalla de damero) y auditivos (auriculares). Clave para estudiar desmielinización en vías sensitivas.',
    duration: '45 Minutos',
    specialists: ['Técnico en Neurofisiología Clínica', 'Neurólogo Evaluador'],
    benefits: [
      'Detección de lesiones subclínicas en los nervios óptico y auditivo',
      'Herramienta de enorme precisión para el diagnóstico de Esclerosis Múltiple',
      'Evaluación milimétrica de los tiempos de conducción de la señal sensitiva'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'nasofaringolarongoscopia',
    name: 'Nasofaringolarongoscopia',
    description: 'Introducción de un endoscopio flexible ultradelgado por vía nasal para visualizar en tiempo real la faringe, laringe y cuerdas vocales, fundamental para la disfagia.',
    duration: '20 Minutos',
    specialists: ['Médico Especialista en ORL / Fisiatría', 'Logopeda de Apoyo'],
    benefits: [
      'Evaluación en vivo y de máxima nitidez de la dinámica deglutoria',
      'Diagnóstico anatómico de causas de disfonía o parálisis de cuerdas',
      'Fijación segura de pautas de textura alimenticia en disfagia neurológica'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'terapia-dolor',
    name: 'Terapia del Dolor',
    description: 'Técnicas intervencionistas especializadas que integran infiltraciones, bloqueos de puntos gatillo y pautas farmacológicas complejas para erradicar el dolor crónico neuropático o espástico.',
    duration: '40 Minutos por Procedimiento',
    specialists: ['Médico Anestesiólogo-Fisiatra', 'Enfermero de Quirófano Clínico'],
    benefits: [
      'Interrupción directa de la señal del dolor neuropático rebelde',
      'Mejora inmediata de la tolerancia e implicación activa en fisioterapia',
      'Reducción marcada del consumo diario de fármacos analgésicos orales'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'terapia-neural',
    name: 'Terapia Neural',
    description: 'Tratamiento holístico y neurovegetativo que consiste en inyectar bajas dosis de un anestésico local (como procaína) en zonas irritadas causantes de trastornos crónicos o dolores rebeldes.',
    duration: '30 Minutos',
    specialists: ['Médico especialista en Terapia Regulatória', 'Enfermero Asistente'],
    benefits: [
      'Restauración de la conductancia y polaridad celular natural de los tejidos',
      'Efecto analgésico y desinflamatorio inmediato y sostenido',
      'Regulación local del sistema de dolor autonómico'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'ondas-choque',
    name: 'Ondas de Choque',
    description: 'Aplicación focalizada de ondas acústicas de alta potencia física que provocan efectos mecánicos y biológicos locales para combatir la fibrosis, rigidez articular y calcificaciones.',
    duration: '20 Minutos',
    specialists: ['Fisioterapeuta especialista en Electromedicina', 'Rehabilitador Adjunto'],
    benefits: [
      'Disolución progresiva de calcificaciones tendinosas dolorosas',
      'Potente estimulación de la producción de colágeno local',
      'Rápido alivio y desinflamación en fascitis, tendinitis y capsulitis'
    ],
    intensity: 'Media',
    iconName: 'Activity',
    category: 'procedimiento'
  },
  {
    id: 'presoterapia',
    name: 'Presoterapia',
    description: 'Terapia neumática computarizada de drenaje mediante cámaras de aire secuenciales. Ideal para reactivar el retorno circulatorio y desobstruir edemas en extremidades con flacidez.',
    duration: '30 Minutos',
    specialists: ['Auxiliar de Fisioterapia', 'Terapeuta a cargo'],
    benefits: [
      'Favorecimiento activo de la recirculación venosa y linfática profunda',
      'Reducción drástica de la pesadez y edemas en miembros inmovilizados',
      'Sensación reconfortante de ligereza y desintoxicación muscular'
    ],
    intensity: 'Baja',
    iconName: 'Activity',
    category: 'procedimiento'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Elena González',
    role: 'Familiar de Paciente',
    relation: 'Hija de Carlos (Paciente recuperándose de un ACV)',
    rating: 5,
    text: 'A mi padre le dio un ictus hace un año y no podía mover la parte derecha de su cuerpo ni hablar claramente. El equipo del Centro Neurológico ha obrado milagros. Gracias a la combinación de Fisioterapia y Logopedia hoy ya pasea solo por la casa y mantiene conversaciones cotidianas. Su empatía nos devolvió la esperanza.',
    date: 'Hace 2 meses',
    avatarSeed: 'carlos'
  },
  {
    id: 'test-2',
    author: 'Juan Manuel Roldán',
    role: 'Paciente',
    relation: 'Diagnosticado con Enfermedad de Parkinson',
    rating: 5,
    text: 'Inicié tratamiento debido a problemas críticos de temblor y congelamiento que arruinaban mi marcha. No solo he recuperado amplitud en mis pasos aplicando el método BIG, sino que las clases lúdicas con música me ayudan a no bloquearme en las puertas. Es un lugar donde te sientes respetado y activo.',
    date: 'Hace 3 semanas',
    avatarSeed: 'juan'
  },
  {
    id: 'test-3',
    author: 'Sonia Domínguez',
    role: 'Familiar de Paciente',
    relation: 'Madre de Mateo (Parálisis cerebral infantil, 6 años)',
    rating: 5,
    text: 'Mateo asiste a Neurorehabilitación Infantil. Su terapeuta es simplemente angelical; utiliza juegos de realidad virtual adaptados y el método Bobath. Mi hijo antes apenas controlaba su postura corporal, ahora logra sentarse sin soporte por largos períodos y manipula juguetes con entusiasmo. Un centro único y con inmenso amor.',
    date: 'Hace 1 mes',
    avatarSeed: 'mateo'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '1. ¿Su familiar o usted experimentan dificultades motoras o debilidad muscular en alguna zona el cuerpo?',
    options: [
      {
        text: 'Sí, tiene parálisis o debilidad severa en un brazo, una pierna o de forma global.',
        score: { fisioterapia: 4, 'terapia-ocupacional': 3, neurotecnologia: 3 }
      },
      {
        text: 'Sí, siente rigidez muscular, calambres persistentes o fatiga muy rápida al mínimo esfuerzo.',
        score: { fisioterapia: 3, em: 2, 'terapia-ocupacional': 2 }
      },
      {
        text: 'No percibo debilidad ni rigidez corporal relevante.',
        score: {}
      }
    ]
  },
  {
    id: 2,
    question: '2. Respecto a la deambulación, equilibrio y coordinación general:',
    options: [
      {
        text: 'Sufre caídas frecuentes, temblores al estar de pie o desequilibrios evidentes.',
        score: { fisioterapia: 4, neurotecnologia: 2 }
      },
      {
        text: 'Se bloquea momentáneamente al caminar o arrastra los pies sistemáticamente.',
        score: { fisioterapia: 4, parkinson: 3 }
      },
      {
        text: 'Camina y conserva el equilibrio adecuadamente por sí solo.',
        score: {}
      }
    ]
  },
  {
    id: 3,
    question: '3. En referencia a la independencia para vestirse, comer solos o asearse en el baño:',
    options: [
      {
        text: 'Requiere soporte o asistencia física obligada en todas las tareas descritas.',
        score: { 'terapia-ocupacional': 5, fisioterapia: 2 }
      },
      {
        text: 'Es capaz de hacerlo solo, pero le toma excesivo tiempo o presenta problemas de motricidad fina.',
        score: { 'terapia-ocupacional': 4, neurotecnologia: 3 }
      },
      {
        text: 'Funciona de manera normal y totalmente independiente.',
        score: {}
      }
    ]
  },
  {
    id: 4,
    question: '4. Con respecto a tragar alimentos/líquidos y expresarse verbalmente:',
    options: [
      {
        text: 'Atraga frecuentemente con agua o comida, tose mucho al comer, o le cuesta articular sonidos básicos.',
        score: { logopedia: 5 }
      },
      {
        text: 'Le cuesta encontrar las palabras indicadas o articular frases estructuradas, pero traga bien.',
        score: { logopedia: 4, neuropsicologia: 2 }
      },
      {
        text: 'Se comunica excelentemente sin problemas expresivos ni tos al comer.',
        score: {}
      }
    ]
  },
  {
    id: 5,
    question: '5. Referente a funciones del pensamiento (memoria, concentración, atención u orientación):',
    options: [
      {
        text: 'Frecuentemente olvida acontecimientos recientes, se desorienta en la calle o muestra cambios bruscos en su personalidad y conducta.',
        score: { neuropsicologia: 5 }
      },
      {
        text: 'Nota cierta lentitud mental para procesar órdenes complejas o fatiga cognitiva rápida.',
        score: { neuropsicologia: 3, 'terapia-ocupacional': 2 }
      },
      {
        text: 'Mantiene una cognición ágil, orientada y con buena memoria general.',
        score: {}
      }
    ]
  }
];

export const CLINIC_STATIONS = [
  { name: 'Entrada y Recepción Accesible', desc: 'Acceso amplio a nivel de acera sin barreras arquitectónicas ni escalones, ideal para ambulancias y sillas de ruedas.' },
  { name: 'Sala de Fisioterapia Neuromuscular', desc: 'Espacio de 150m² equipado con grúas de bipedestación, paralelas de marcha, canapés asistidos e iluminación natural.' },
  { name: 'Unidad de Rehabilitación Robótica', desc: 'Sistemas de suspensión asistida, sensores de presión, tecnología de realidad virtual interactiva y guantes de reentrenamiento cerebral.' },
  { name: 'Consultorio de Logopedia y Deglución', desc: 'Cabina aislada acústicamente para reentrenamiento oral-facial, con equipos de biofeedback vocal y preparación alimentaria.' },
  { name: 'Gabinete de Neuropsicología y Estimulación', desc: 'Espacio tranquilo dedicado a la evaluación cognitiva estructurada, relajación y terapia de apoyo directo al cuidador.' },
  { name: 'Área de Terapia Ocupacional Independiente', desc: 'Cocina y baño simulados a escala real para reentrenar de manera fidedigna los agarres, la higiene autónoma y cocina segura.' }
];

export const TRANSIT_GUIDE = [
  {
    method: 'En Coche / Ambulancia',
    route: 'Salida 24B de la Autovía del Norte. Contamos con una zona reservada de desembarque inmediato justo en la puerta principal y Parking Gratuito Adaptado debajo del centro.'
  },
  {
    method: 'Metro / Autobús',
    route: 'Línea 4 (Estación "Parque de la Salud" - salida adaptada con ascensor a 50 metros). Autobús urbano: Líneas 12, 45 y C2 (Parada "Rehabilitación Neurológica" en la misma acera).'
  },
  {
    method: 'Accesibilidad física',
    route: 'Todo nuestro centro está al 100% libre de barreras arquitectónicas. Baños adaptados para grúa, puertas automáticas de 1,20m de ancho y señalética de alta visibilidad para baja visión.'
  }
];
