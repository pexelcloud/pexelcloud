'use client'

import { motion } from 'framer-motion'
import { Cloud, Code, Zap, Palette, Database, Shield } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Cloud,
      title: 'Infraestructura Cloud',
      description: 'Migración, optimización y gestión de infraestructura cloud para mejorar la escalabilidad y reducir costos.',
      features: ['AWS, Azure, GCP', 'Docker & Kubernetes', 'CI/CD Pipeline', 'Monitoreo 24/7']
    },
    {
      icon: Code,
      title: 'Desarrollo Web',
      description: 'Aplicaciones web modernas, rápidas y escalables con las últimas tecnologías y mejores prácticas.',
      features: ['React, Next.js, Vue', 'APIs REST & GraphQL', 'Bases de datos', 'PWA & Mobile-first']
    },
    {
      icon: Zap,
      title: 'Automatizaciones IA',
      description: 'Implementamos inteligencia artificial para automatizar procesos y mejorar la eficiencia de tu negocio.',
      features: ['Chatbots inteligentes', 'Análisis predictivo', 'Procesamiento NLP', 'Machine Learning']
    },
    {
      icon: Palette,
      title: 'UX/UI Design',
      description: 'Diseño centrado en el usuario que convierte visitantes en clientes y mejora la experiencia digital.',
      features: ['Research & Testing', 'Prototipado interactivo', 'Design Systems', 'Usabilidad avanzada']
    },
    {
      icon: Database,
      title: 'Consultoría TI',
      description: 'Asesoramiento estratégico para optimizar tu infraestructura tecnológica y procesos digitales.',
      features: ['Auditoría tecnológica', 'Roadmap digital', 'Transformación digital', 'Mejores prácticas']
    },
    {
      icon: Shield,
      title: 'Seguridad & Compliance',
      description: 'Protegemos tu negocio con medidas de seguridad robustas y cumplimiento normativo.',
      features: ['Penetration Testing', 'GDPR Compliance', 'Backup & Recovery', 'Security Training']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="servicios" className="py-32 bg-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones tecnológicas integrales diseñadas para impulsar el crecimiento 
            de tu empresa con eficiencia y innovación.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card border border-gray-200 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <service.icon size={32} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-black mb-4 group-hover:text-gray-700 transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-black rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-accent-50 to-accent-100 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-black mb-4">
              ¿Necesitas una solución personalizada?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Cada empresa es única. Te ayudamos a encontrar la solución tecnológica 
              perfecta para tus necesidades específicas.
            </p>
            <a
              href="#contacto"
              className="bg-accent-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              Solicitar consulta gratuita
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}