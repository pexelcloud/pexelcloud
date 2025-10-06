'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const faqData = [
    {
      id: 1,
      question: "¿Qué servicios ofrece PexelCloud?",
      answer: "PexelCloud ofrece servicios completos de infraestructura cloud, desarrollo web personalizado, automatizaciones con IA, diseño UX/UI, consultoría tecnológica y soluciones de seguridad y compliance para empresas de todos los tamaños."
    },
    {
      id: 2,
      question: "¿Cuánto tiempo toma implementar una solución?",
      answer: "Los tiempos varían según la complejidad del proyecto. Proyectos web básicos: 2-4 semanas. Infraestructura cloud: 1-3 meses. Automatizaciones IA: 3-6 semanas. Siempre proporcionamos cronogramas detallados antes de comenzar."
    },
    {
      id: 3,
      question: "¿Trabajan con empresas pequeñas?",
      answer: "¡Absolutamente! Nos especializamos en empresas pequeñas y medianas. Ofrecemos soluciones escalables y precios accesibles. Cada proyecto se adapta al presupuesto y necesidades específicas de tu empresa."
    },
    {
      id: 4,
      question: "¿Qué tecnologías utilizan?",
      answer: "Utilizamos las tecnologías más modernas: AWS, Google Cloud, Azure, React, Next.js, Node.js, Python, Docker, Kubernetes, y las últimas herramientas de IA como ChatGPT API, Claude, y modelos personalizados."
    },
    {
      id: 5,
      question: "¿Ofrecen soporte técnico?",
      answer: "Sí, ofrecemos soporte técnico 24/7 para todos nuestros clientes. Incluye monitoreo continuo, mantenimiento preventivo, actualizaciones de seguridad y respuesta rápida a cualquier incidencia."
    },
    {
      id: 6,
      question: "¿Cómo funciona el proceso de consultoría?",
      answer: "Nuestro proceso incluye: 1) Consulta inicial gratuita para entender tus necesidades, 2) Análisis técnico detallado, 3) Propuesta personalizada con cronograma y presupuesto, 4) Implementación con seguimiento continuo."
    },
    {
      id: 7,
      question: "¿Garantizan la seguridad de los datos?",
      answer: "Sí, implementamos las mejores prácticas de seguridad: encriptación end-to-end, cumplimiento GDPR, certificaciones de seguridad, backups automáticos y monitoreo continuo de amenazas."
    },
    {
      id: 8,
      question: "¿Pueden migrar mi infraestructura actual?",
      answer: "¡Por supuesto! Especialistas en migración cloud sin interrupciones. Migramos desde servidores físicos, VPS, o entre proveedores cloud manteniendo el funcionamiento de tu negocio."
    },
    {
      id: 9,
      question: "¿Qué incluye el mantenimiento?",
      answer: "El mantenimiento incluye: actualizaciones de seguridad, optimización de rendimiento, backups automáticos, monitoreo 24/7, reportes mensuales y soporte técnico ilimitado."
    },
    {
      id: 10,
      question: "¿Cómo puedo contactarlos?",
      answer: "Puedes contactarnos por WhatsApp para respuesta inmediata, email para consultas detalladas, o completar el formulario de contacto. Respondemos en menos de 24 horas garantizado."
    }
  ]

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <section id="faq" className="py-32 bg-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <HelpCircle size={48} className="text-accent-600 mr-4" />
            <h2 className="text-4xl md:text-5xl font-bold gradient-text">
              Preguntas Frecuentes
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra respuestas a las preguntas más comunes sobre nuestros servicios, 
            procesos y cómo podemos ayudarte a transformar tu negocio.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card rounded-2xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-accent-50 transition-colors duration-300 group"
              >
                <h3 className="text-lg font-semibold text-black group-hover:text-accent-600 transition-colors duration-300">
                  {item.question}
                </h3>
                <div className="flex-shrink-0 ml-4">
                  {openItems.includes(item.id) ? (
                    <ChevronUp size={24} className="text-accent-600" />
                  ) : (
                    <ChevronDown size={24} className="text-gray-400 group-hover:text-accent-600 transition-colors duration-300" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {openItems.includes(item.id) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6">
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-gray-600 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-accent-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              ¿No encontraste tu respuesta?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Nuestro equipo está listo para ayudarte con cualquier pregunta específica
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contacto"
                className="bg-white text-accent-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
              >
                Contactar Ahora
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-300"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
