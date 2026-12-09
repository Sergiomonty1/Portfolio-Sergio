'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiPlay } from 'react-icons/fi'

// Webs para negocios (diciembre de 2026): el vídeo del servicio, en español y en inglés,
// y los trabajos de webs para bares: la muestra de Monty Web y la carta real del bar Sabores.

const videos = {
  es: { label: 'Español', src: '/videos/web-negocio-es.mp4', poster: '/images/webs/video-es.jpg' },
  en: { label: 'English', src: '/videos/web-negocio-en.mp4', poster: '/images/webs/video-en.jpg' },
} as const
type Idioma = keyof typeof videos

const trabajos = [
  {
    id: 'bodeguita',
    etiqueta: 'Muestra',
    title: 'Bodeguita El Compás',
    description:
      'Web de una página para un bar: carta con precios por tapa, media y ración, horario que dice si está abierto ahora, mapa y reservas de grupos que llegan por WhatsApp. El bar es inventado: es la muestra que enseño a los negocios.',
    image: '/images/webs/bodeguita.jpg',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive', 'SEO local'],
    links: [
      { label: 'Ver la web', href: 'https://montyweb-sevilla.github.io/bodeguita-el-compas.html' },
      { label: 'Monty Web', href: 'https://montyweb-sevilla.github.io' },
    ],
  },
  {
    id: 'sabores',
    etiqueta: 'Proyecto real',
    title: 'Carta digital del bar Sabores',
    description:
      'Carta con QR en 5 idiomas para un bar de Sevilla, con los alérgenos de cada plato. Se traduce sola cuando cambia un plato y el equipo la actualiza desde su panel sin saber programar: menús de grupo, arroz del día y platos fuera de carta.',
    image: '/images/webs/carta-sabores.jpg',
    technologies: ['Next.js', 'Firebase', 'Vercel', 'i18n'],
    links: [{ label: 'Ver la carta', href: 'https://cartabarsabores.vercel.app' }],
  },
]

export const WebsSection: React.FC = () => {
  const [idioma, setIdioma] = useState<Idioma>('es')
  const v = videos[idioma]

  return (
    <section id="webs" className="py-24 sm:py-32 lg:py-40 relative overflow-hidden">
      <div className="orb w-[300px] h-[300px] bg-accent/[0.03] top-10 -left-24" style={{ animationDelay: '-4s' }} />

      <div className="max-w-7xl mx-auto px-6 sm:px-16 lg:px-24 relative z-10">
        <motion.p className="tag-decoration mb-2" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          {'<section>'}
        </motion.p>

        <motion.h2
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-accent mb-4 tracking-tight"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Webs para negocios
        </motion.h2>

        <motion.p
          className="text-gray-400 text-lg max-w-2xl mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Además de videojuegos, hago webs de una página y cartas digitales para bares y pequeños negocios: rápidas, pensadas
          para el móvil y publicadas a nombre del cliente. Este es el vídeo del servicio, con mi voz (el de inglés es el que uso en Fiverr).
        </motion.p>

        {/* Vídeo del servicio, en español o en inglés */}
        <motion.div
          className="bg-surface-50 border-t-4 border-t-accent mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4">
            <h3 className="flex items-center gap-2 text-white font-bold">
              <FiPlay className="text-accent" size={16} /> Vídeo del servicio
            </h3>
            <div className="flex gap-2" role="tablist" aria-label="Idioma del vídeo">
              {(Object.keys(videos) as Idioma[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={idioma === k}
                  onClick={() => setIdioma(k)}
                  className={`px-4 py-1.5 text-sm font-semibold rounded-full border transition-colors ${
                    idioma === k ? 'bg-accent text-black border-accent' : 'border-gray-700 text-gray-300 hover:border-white hover:text-white'
                  }`}
                  data-cursor="pointer"
                >
                  {videos[k].label}
                </button>
              ))}
            </div>
          </div>
          <div className="aspect-video bg-black">
            <video
              key={v.src}
              className="w-full h-full"
              controls
              playsInline
              preload="metadata"
              poster={v.poster}
            >
              <source src={v.src} type="video/mp4" />
            </video>
          </div>
          <p className="px-5 sm:px-6 py-3 text-xs text-gray-500">
            Animado con código y montado con ffmpeg. La voz es la mía, clonada con IA en mi ordenador. El bar del vídeo es una muestra inventada.
          </p>
        </motion.div>

        {/* Trabajos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {trabajos.map((t, index) => (
            <motion.article
              key={t.id}
              className="group bg-surface-50 overflow-hidden border-t-4 border-t-accent card-shine flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="aspect-[16/10] bg-surface-200 relative overflow-hidden">
                <img src={t.image} alt={t.title} className="absolute inset-0 w-full h-full object-cover object-top" loading="lazy" />
                <span className="absolute bottom-3 left-3 bg-black/80 text-accent text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                  {t.etiqueta}
                </span>
              </div>
              <div className="p-6 flex flex-col gap-4 flex-1">
                <h3 className="text-xl font-bold text-white">{t.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t.description}</p>
                <div className="flex flex-wrap gap-2">
                  {t.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-surface-200 text-gray-300 text-xs font-medium rounded-sm border border-gray-800">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-auto pt-2">
                  {t.links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                        i === 0 ? 'bg-accent text-black hover:bg-accent-hover' : 'border border-gray-700 text-gray-300 hover:border-white hover:text-white'
                      }`}
                      data-cursor="pointer"
                    >
                      <FiExternalLink size={15} /> {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          className="text-gray-400 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ¿Tienes un bar o un pequeño negocio? También ofrezco este servicio en{' '}
          <a href="https://www.fiverr.com/sergiomonty1" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline" data-cursor="pointer">
            Fiverr
          </a>
          .
        </motion.p>

        <motion.p className="tag-decoration mt-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          {'</section>'}
        </motion.p>
      </div>
    </section>
  )
}
