'use client'

import { motion } from 'framer-motion'
import { companyInfo } from '@/config/company'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="section-padding bg-white text-black">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-8xl font-bold mb-32 tracking-tight"
        >
          {companyInfo.about.title}
        </motion.h2>

        {/* Block 1: Vision + Image */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-500">
              {companyInfo.about.vision.title}
            </h3>
            <p className="text-4xl md:text-5xl font-bold leading-tight mb-8">
              {companyInfo.about.vision.text}
            </p>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-700">
              {companyInfo.about.vision.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg overflow-hidden"
          >
            <Image 
              src={companyInfo.about.images[0]} 
              alt="Vision"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Block 2: Image + Mission */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-300 rounded-lg overflow-hidden order-2 md:order-1"
          >
            <Image 
              src={companyInfo.about.images[2]} 
              alt="Mission"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-500">
              {companyInfo.about.mission.title}
            </h3>
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-800">
              {companyInfo.about.mission.text}
            </p>
          </motion.div>
        </div>

        {/* Block 3: Story - Full Width with Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Background Image */}
          <div className="relative w-full h-[70vh] bg-gradient-to-br from-gray-800 to-black rounded-lg overflow-hidden mb-12">
            <Image 
              src={companyInfo.about.images[1]} 
              alt="Story"
              fill
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            
            {/* Story Text Overlay */}
            <div className="absolute inset-0 flex items-end p-8 md:p-16">
              <div className="max-w-4xl">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-gray-400">
                  {companyInfo.about.story.title}
                </h3>
                <p className="text-3xl md:text-4xl font-light leading-relaxed italic text-white">
                  "{companyInfo.about.story.text}"
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

