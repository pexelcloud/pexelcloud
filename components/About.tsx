'use client'

import { motion } from 'framer-motion'
import { Target, Users, Lightbulb, Award } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Target,
      title: 'Enfoque en Resultados',
      description: 'Cada proyecto está orientado a generar valor real y medible para tu negocio.'
    },
    {
      icon: Users,
      title: 'Colaboración Directa',
      description: 'Trabajamos como parte de tu equipo, manteniendo comunicación constante y transparente.'
    },
    {
      icon: Lightbulb,
      title: 'Innovación Continua',
      description: 'Aplicamos las últimas tecnologías y metodologías para mantener tu empresa a la vanguardia.'
    },
    {
      icon: Award,
      title: 'Calidad Garantizada',
      description: 'Cumplimos los más altos estándares de calidad en cada entrega y proyecto.'
    }
  ]

  const stats = [
    { number: '5+', label: 'Años de experiencia' },
    { number: '100+', label: 'Proyectos exitosos' },
    { number: '50+', label: 'Empresas satisfechas' },
    { number: '99%', label: 'Satisfacción del cliente' }
  ]

  return (
    <section id="nosotros" className="py-32 bg-modern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sección 1: Acerca de PexelCloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-8">
            Acerca de PexelCloud
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Somos un equipo de especialistas en tecnología cloud, desarrollo web y automatización 
              con IA, dedicados a transformar empresas pequeñas y medianas a través de soluciones 
              tecnológicas innovadoras y eficientes.
            </p>
            
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Nuestra misión es democratizar la tecnología avanzada, haciendo que las mejores 
              herramientas y procesos estén al alcance de todos los negocios, sin importar su tamaño.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-6 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="text-4xl font-bold text-black mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>


        {/* Sección 3: Nuestro Proceso */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              Nuestro Proceso
            </h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Seguimos una metodología probada que garantiza resultados excepcionales 
              en cada proyecto que emprendemos.
            </p>
          </div>

          <div className="bg-accent-600 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {[
                { step: 'Análisis y diagnóstico de necesidades', icon: '🔍' },
                { step: 'Propuesta de solución personalizada', icon: '📋' },
                { step: 'Desarrollo e implementación ágil', icon: '⚡' },
                { step: 'Testing y optimización', icon: '🧪' },
                { step: 'Soporte y mantenimiento continuo', icon: '🛠️' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
                    {item.icon}
                  </div>
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-3">
                    {index + 1}
                  </div>
                  <p className="text-sm font-medium">{item.step}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}