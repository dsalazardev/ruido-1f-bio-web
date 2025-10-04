
export const homeContent = {
    title: "Análisis y Mitigación del Ruido de Parpadeo (1/f)",
    subtitle: "en Señales Biomédicas",
    authors: "Autores: Daner Alejandro Salazar Colorado, Jaime Andres Cardona Diaz",
    date: "Fecha: 04 de Octubre de 2025",
    course: "Presentación Académica - Ingenieria de Sistemas y Computación",
    downloadButton: "Descargar Informe",
    reportLink: "https://drive.google.com/drive/folders/1Hyh77mderBIQ1JdHRFEQ6aXZm02LiROW?usp=sharing",
    presentationButton: "Modo Presentación",
};

export const introContent = {
    title: "El Desafío del Ruido en Señales Biomédicas",
    cards: [
        { title: "Señal Biomédica", text: "Manifestación medible de un proceso fisiológico (ej. latido del corazón, actividad cerebral).", borderColor: "border-primary" },
        { title: "Contenido Informativo", text: "Los patrones en estas señales revelan el estado de salud o enfermedad de un sistema biológico.", borderColor: "border-primary" },
        { title: "El Desafío", text: "Las bioseñales son de muy baja amplitud (μV a mV), haciéndolas vulnerables a la contaminación por ruido.", borderColor: "border-destructive" }
    ],
    chart: {
        caption: "Objetivo Clave: Maximizar la SNR para garantizar un diagnóstico fiable."
    }
};

export const signalTypesContent = {
    title: "Ventanas a la Fisiología Humana",
    headers: ["Señal", "Origen", "Relevancia Clínica"],
    signals: [
        { name: "❤️ ECG (Electrocardiograma)", origin: "Actividad eléctrica del corazón", relevance: "Detección de arritmias, isquemia." },
        { name: "🧠 EEG (Electroencefalograma)", origin: "Actividad neuronal del córtex cerebral", relevance: "Diagnóstico de epilepsia, estudio del sueño." },
        { name: "💪 EMG (Electromiograma)", origin: "Potenciales de acción musculares", relevance: "Diagnóstico neuromuscular, control de prótesis." }
    ]
};

export const noise1fContent = {
    title: "Ruido de Parpadeo (1/f) o Ruido Rosa",
    definitions: [
        { title: "Definición", text: "Ruido con densidad espectral de potencia (PSD) inversamente proporcional a la frecuencia (", formula: String.raw`\(PSD \propto 1/f^\alpha\)`, textAfter: String.raw`, con \(\alpha \approx 1\)).` },
        { title: "Característica Espectral", text: "La mayor parte de su energía se concentra en las bajas frecuencias." },
        { title: "Diferencia Clave vs. Ruido Blanco", text: "El ruido blanco tiene potencia constante. El ruido 1/f domina a bajas frecuencias, donde reside información vital de señales como ECG y EEG." }
    ]
};

export const originContent = {
    title: "El Doble Origen del Ruido 1/f: ¿Artefacto o Fisiología?",
    sources: [
        { 
            type: "electronic",
            title: "1. Origen Electrónico (Instrumental)", 
            points: [
                "Generado en amplificadores y sensores.",
                "Causado por fluctuaciones en materiales semiconductores.",
                "<strong class='text-red-600'>Es un artefacto a eliminar.</strong>"
            ],
            borderColor: "border-accent"
        },
        { 
            type: "biological",
            title: "2. Origen Biológico (Fisiológico)", 
            points: [
                "Propiedad intrínseca de sistemas biológicos complejos (corazón, cerebro).",
                "Refleja dinámicas autoorganizadas y 'memoria' del sistema.",
                "<strong class='text-green-700'>Puede contener información diagnóstica valiosa.</strong>"
            ],
            borderColor: "border-primary"
        }
    ]
};

export const impactContent = {
    title: "Impacto en el Diagnóstico y Consecuencias Clínicas",
    corruption: {
        title: "¿Cómo Corrompe la Información Clínica?",
        morphology: { title: "Corrupción de la Morfología", text: "En ECG, puede enmascarar o simular desviaciones del segmento ST, llevando a falsos diagnósticos de isquemia. En EEG, oculta actividad de ondas lentas." },
        features: { title: "Limitaciones en Extracción de Características", text: "Introduce errores en el cálculo de parámetros como la Variabilidad de la Frecuencia Cardíaca (HRV)." }
    },
    images: {
        clean: "Señal Limpia",
        corrupt: "Señal Corrupta"
    },
    consequences: [
        { title: "Diagnósticos Erróneos", text: "Falsos positivos o negativos.", color: "bg-red-100" },
        { title: "Tratamientos Inadecuados", text: "Procedimientos innecesarios u omisión de tratamientos vitales.", color: "bg-yellow-100" },
        { title: "Ambigüedad e Incertidumbre", text: "Reduce la confianza en la tecnología.", color: "bg-blue-100" }
    ]
};

export const strategiesContent = {
    title: "Estrategias de Mitigación",
    hardware: {
        title: "Hardware",
        points: [
            "<strong>Amplificadores de Bajo Ruido:</strong> Usar componentes de alta calidad.",
            "<strong>Estabilización por Chopper:</strong> Técnica altamente efectiva que modula la señal fuera de la banda de ruido 1/f para su amplificación.",
            "<strong>Dimensionamiento de Transistores:</strong> Componentes más grandes generan menos ruido.",
            "<strong>Apantallamiento y Diseño de PCB:</strong> Blindaje adecuado para minimizar interferencias."
        ]
    },
    classic: {
        title: "Métodos Clásicos",
        methods: [
            { name: "Filtrado Pasa-Alto", desc: "Elimina componentes de baja frecuencia. Es simple y rápido.", disadvantage: "Desventaja: Riesgo de distorsionar la señal de interés (ej. onda T en ECG)." },
            { name: "Detrending", desc: "Estima y resta la deriva lenta de la línea de base.", disadvantage: "Desventaja: Puede fallar con ruido complejo o cambios abruptos." }
        ]
    },
    advanced: {
        title: "Métodos Avanzados",
        methods: [
            { name: "Transformada Wavelet (WT)", desc: "Analiza la señal en tiempo y escala. Ideal para preservar características agudas como el complejo QRS." },
            { name: "Análisis de Componentes Independientes (ICA)", desc: "Separa las señales en sus fuentes originales. Ideal para limpieza de EEG multicanal (elimina parpadeos, ruido muscular)." },
            { name: "Filtrado Adaptativo y Morfológico", desc: "El adaptativo usa una señal de referencia para cancelar ruido. El morfológico usa operadores basados en la forma para eliminar la deriva sin afectar la morfología." }
        ]
    }
};

export const caseStudiesContent = {
    title: "Casos de Estudio Prácticos",
    cases: {
        ecg: { desc: "<strong>Desafío:</strong> La 'deriva de la línea de base' causada por la respiración o movimiento del paciente es el principal problema. Afecta directamente al análisis del segmento ST. <strong>Solución:</strong> El filtrado preserva la forma de la onda cardíaca." },
        eeg: { desc: "<strong>Desafío:</strong> Distinguir el ruido instrumental del fondo cerebral 1/f es crucial. <strong>Solución:</strong> Se utiliza ICA para eliminar artefactos y luego Wavelets para limpiar el ruido residual." },
        emg: { desc: "<strong>Desafío:</strong> Los artefactos de movimiento contaminan la señal durante contracciones dinámicas. <strong>Solución:</strong> Un filtro Pasa-Alto es efectivo para eliminar el componente de baja frecuencia." }
    }
};

export const conclusionsContent = {
    title: "Conclusiones",
    points: [
        { title: "Doble Naturaleza", text: "El ruido 1/f es tanto un artefacto instrumental como una característica fisiológica, lo que complica su eliminación." },
        { title: "Enfoque Jerárquico", text: "La solución robusta combina un buen diseño de hardware con algoritmos de software avanzados y adaptados a la aplicación." },
        { title: "Impacto Crítico", text: "Una gestión eficaz del ruido es fundamental para la fiabilidad del diagnóstico clínico y el avance de la investigación. Es un pilar de la bioinstrumentación de precisión." }
    ]
};

export const futureContent = {
    title: "Perspectivas Futuras",
    perspectives: [
        { title: "Machine Learning", text: "Las redes neuronales pueden aprender a identificar y eliminar artefactos de forma adaptativa, superando a los algoritmos tradicionales." },
        { title: "Caracterización del Ruido", text: "Cambio de paradigma: en lugar de solo eliminar el ruido 1/f biológico, se busca caracterizarlo como un posible nuevo biomarcador de salud." }
    ]
};

// Aggregate all text for the AI assistant
export const fullPageText = `
${homeContent.title}
${homeContent.subtitle}

${introContent.title}
${introContent.cards.map(c => `${c.title}: ${c.text}`).join('\n')}

${signalTypesContent.title}
${signalTypesContent.signals.map(s => `${s.name}: ${s.origin}. Relevancia: ${s.relevance}`).join('\n')}

${noise1fContent.title}
${noise1fContent.definitions.map(d => `${d.title}: ${d.text}`).join('\n')}

${originContent.title}
${originContent.sources.map(s => `${s.title}\n${s.points.join('\n')}`).join('\n\n')}

${impactContent.title}
${impactContent.corruption.title}
${impactContent.corruption.morphology.title}: ${impactContent.corruption.morphology.text}
${impactContent.corruption.features.title}: ${impactContent.corruption.features.text}
Consecuencias: ${impactContent.consequences.map(c => c.title).join(', ')}

${strategiesContent.title}
Hardware: ${strategiesContent.hardware.points.join(', ')}
Métodos Clásicos: ${strategiesContent.classic.methods.map(m => m.name).join(', ')}
Métodos Avanzados: ${strategiesContent.advanced.methods.map(m => m.name).join(', ')}

${conclusionsContent.title}
${conclusionsContent.points.map(p => `${p.title}: ${p.text}`).join('\n')}

${futureContent.title}
${futureContent.perspectives.map(p => `${p.title}: ${p.text}`).join('\n')}
`;
