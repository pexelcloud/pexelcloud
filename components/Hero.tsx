'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Cloud, Code, Zap, Palette, Cpu, Globe, Lock, Wifi, Terminal, GitBranch, Layers, Shield, Rocket, Monitor, Smartphone, Laptop, Database, Server } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const floatingIcons = [
    // Nubes y elementos cloud
    { Icon: Cloud, delay: 0, position: { top: '10%', left: '5%' } },
    { Icon: Cloud, delay: 0.3, position: { top: '15%', right: '8%' } },
    { Icon: Cloud, delay: 0.6, position: { top: '25%', left: '12%' } },
    { Icon: Cloud, delay: 0.9, position: { top: '20%', right: '15%' } },
    { Icon: Cloud, delay: 1.2, position: { top: '35%', left: '3%' } },
    { Icon: Cloud, delay: 1.5, position: { top: '30%', right: '5%' } },
    
    // Código y desarrollo
    { Icon: Code, delay: 0.2, position: { top: '12%', left: '20%' } },
    { Icon: Code, delay: 0.8, position: { top: '18%', right: '25%' } },
    { Icon: Code, delay: 1.4, position: { top: '28%', left: '8%' } },
    { Icon: Terminal, delay: 0.5, position: { top: '22%', right: '12%' } },
    { Icon: Terminal, delay: 1.1, position: { top: '32%', left: '18%' } },
    { Icon: GitBranch, delay: 0.7, position: { top: '16%', right: '18%' } },
    { Icon: GitBranch, delay: 1.3, position: { top: '26%', left: '25%' } },
    
    // Tecnología y hardware
    { Icon: Cpu, delay: 0.4, position: { top: '14%', left: '30%' } },
    { Icon: Cpu, delay: 1.0, position: { top: '24%', right: '30%' } },
    { Icon: Database, delay: 0.6, position: { top: '19%', left: '35%' } },
    { Icon: Database, delay: 1.2, position: { top: '29%', right: '35%' } },
    { Icon: Server, delay: 0.8, position: { top: '17%', left: '40%' } },
    { Icon: Server, delay: 1.4, position: { top: '27%', right: '40%' } },
    
    // Redes y conectividad
    { Icon: Globe, delay: 0.3, position: { top: '13%', left: '45%' } },
    { Icon: Globe, delay: 0.9, position: { top: '23%', right: '45%' } },
    { Icon: Wifi, delay: 0.7, position: { top: '21%', left: '50%' } },
    { Icon: Wifi, delay: 1.3, position: { top: '31%', right: '50%' } },
    
    // Seguridad y capas
    { Icon: Shield, delay: 0.5, position: { top: '11%', left: '55%' } },
    { Icon: Shield, delay: 1.1, position: { top: '21%', right: '55%' } },
    { Icon: Lock, delay: 0.8, position: { top: '25%', left: '60%' } },
    { Icon: Lock, delay: 1.4, position: { top: '35%', right: '60%' } },
    { Icon: Layers, delay: 0.4, position: { top: '15%', left: '65%' } },
    { Icon: Layers, delay: 1.0, position: { top: '25%', right: '65%' } },
    
    // Dispositivos
    { Icon: Monitor, delay: 0.6, position: { top: '18%', left: '70%' } },
    { Icon: Laptop, delay: 1.2, position: { top: '28%', right: '70%' } },
    { Icon: Smartphone, delay: 0.9, position: { top: '16%', left: '75%' } },
    { Icon: Smartphone, delay: 1.5, position: { top: '26%', right: '75%' } },
    
    // Efectos especiales
    { Icon: Zap, delay: 0.2, position: { top: '20%', left: '80%' } },
    { Icon: Zap, delay: 0.8, position: { top: '30%', right: '80%' } },
    { Icon: Palette, delay: 0.5, position: { top: '17%', left: '85%' } },
    { Icon: Palette, delay: 1.1, position: { top: '27%', right: '85%' } },
    { Icon: Rocket, delay: 0.7, position: { top: '22%', left: '90%' } },
    { Icon: Rocket, delay: 1.3, position: { top: '32%', right: '90%' } },
  ]

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className="absolute opacity-30 hover:opacity-50 transition-opacity duration-300"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.3, 0.6, 0.3],
            scale: [0, 0.8, 1.2, 0.8],
            rotate: [0, 10, -10, 0],
            y: [0, -15, 15, 0]
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            delay: delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          style={{
            top: position.top,
            left: position.left,
            right: position.right,
          }}
        >
          <Icon size={24 + Math.random() * 16} className="text-gray-500" />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Main Heading */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-center">
              <span className="gradient-text">Transformamos</span>
              <br />
              <span className="text-3xl md:text-5xl lg:text-6xl text-gray-800">
                tu negocio
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto text-center">
              con{' '}
              <span className="font-semibold text-black">tecnología cloud</span>,{' '}
              <span className="font-semibold text-black">desarrollo web</span> y{' '}
              <span className="font-semibold text-black">automatizaciones IA</span>
            </p>
          </motion.div>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto"
          >
            Especialistas en infraestructura cloud, UX excepcional y soluciones tecnológicas 
            para empresas pequeñas, medianas y negocios que buscan crecer.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <a
              href="#servicios"
              className="bg-accent-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              Conoce nuestros servicios
              <ArrowRight size={20} />
            </a>
            <a
              href="#contacto"
              className="border-2 border-accent-600 text-accent-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-accent-600 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Contactar ahora
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto"
          >
            {[
              { number: '100+', label: 'Proyectos completados' },
              { number: '50+', label: 'Empresas satisfechas' },
              { number: '24/7', label: 'Soporte técnico' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-black mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}