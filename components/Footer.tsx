'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    servicios: [
      { name: 'Infraestructura Cloud', href: '#servicios' },
      { name: 'Desarrollo Web', href: '#servicios' },
      { name: 'Automatizaciones IA', href: '#servicios' },
      { name: 'UX/UI Design', href: '#servicios' },
      { name: 'Consultoría TI', href: '#servicios' },
      { name: 'Seguridad', href: '#servicios' }
    ],
    empresa: [
      { name: 'Acerca de Nosotros', href: '#nosotros' },
      { name: 'Proceso de Trabajo', href: '#nosotros' },
      { name: 'Casos de Éxito', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Carreras', href: '#' }
    ],
    soporte: [
      { name: 'Centro de Ayuda', href: '#' },
      { name: 'Documentación', href: '#' },
      { name: 'Soporte Técnico', href: '#contacto' },
      { name: 'Status del Sistema', href: '#' },
      { name: 'Comunidad', href: '#' },
      { name: 'Contacto', href: '#contacto' }
    ]
  }

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' }
  ]

  const contactInfo = [
    { icon: Mail, text: 'contacto@pexelcloud.com', href: 'mailto:contacto@pexelcloud.com' },
    { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, text: 'Ciudad de México, México', href: '#' }
  ]

  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6">
                  <Image
                    src="/pexelcloud-logo.svg"
                    alt="PexelCloud Logo"
                    width={80}
                    height={80}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 filter brightness-0 invert"
                  />
                </div>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Transformamos empresas pequeñas y medianas con soluciones tecnológicas 
                  innovadoras en infraestructura cloud, desarrollo web y automatización IA.
                </p>
                
                {/* Contact Info */}
                <div className="space-y-3">
                  {contactInfo.map((contact, index) => (
                    <a
                      key={index}
                      href={contact.href}
                      className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      <contact.icon size={18} />
                      <span>{contact.text}</span>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Services */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h4 className="text-lg font-semibold mb-6">Servicios</h4>
                <ul className="space-y-3">
                  {footerLinks.servicios.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Company */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h4 className="text-lg font-semibold mb-6">Empresa</h4>
                <ul className="space-y-3">
                  {footerLinks.empresa.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Support */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h4 className="text-lg font-semibold mb-6">Soporte</h4>
                <ul className="space-y-3">
                  {footerLinks.soporte.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="text-xl font-semibold mb-2">
                Mantente actualizado
              </h4>
              <p className="text-gray-400">
                Recibe las últimas noticias sobre tecnología y nuestros servicios.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-4">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 md:w-64 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent text-white placeholder-gray-400"
              />
              <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200">
                Suscribirse
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="border-t border-gray-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-400 text-sm">
              © {currentYear} PexelCloud. Todos los derechos reservados.
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
              
              {/* Legal Links */}
              <div className="flex items-center space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Política de Privacidad
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  Términos de Servicio
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}