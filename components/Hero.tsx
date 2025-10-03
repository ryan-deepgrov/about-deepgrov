'use client'

import { motion } from 'framer-motion'
import { companyInfo } from '@/config/company'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0">
        <Image 
          src={companyInfo.hero.backgroundVideo}
          alt="Hero Background"
          fill
          className="object-cover opacity-50"
          priority
        />
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-tight">
            {companyInfo.hero.headline}
          </h1>
          <p className="text-xl md:text-2xl mb-16 font-light tracking-tight text-gray-300 max-w-4xl mx-auto leading-relaxed">
            {companyInfo.hero.subheadline}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

