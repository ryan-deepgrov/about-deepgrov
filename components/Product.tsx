'use client'

import { motion } from 'framer-motion'
import { companyInfo } from '@/config/company'
import { useState } from 'react'
import Image from 'next/image'

export default function Product() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    
    // 더미 성공 처리 (실제 API 연동 전)
    setTimeout(() => {
      setStatus('success')
      setMessage(companyInfo.product.waitlist.successMessage)
      setEmail('')
    }, 1000)
  }

  return (
    <section id="product" className="section-padding bg-black text-white">
      <div className="max-w-7xl mx-auto">
        {/* Product Name & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            {companyInfo.product.name}
          </h2>
          <p className="text-2xl md:text-3xl font-light text-gray-400">
            {companyInfo.product.tagline}
          </p>
        </motion.div>

        {/* Product Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[60vh] bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden mb-20"
        >
          <Image 
            src={companyInfo.product.media.hero} 
            alt="Frontia"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Product Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32 max-w-4xl"
        >
          <p className="text-3xl md:text-4xl font-light leading-tight mb-6">
            {companyInfo.product.intro}
          </p>
          <p className="text-2xl md:text-3xl font-light text-gray-400 italic">
            {companyInfo.product.subtitle}
          </p>
        </motion.div>

        {/* Key Features - More spacious */}
        <div className="space-y-32 mb-32">
          {companyInfo.product.features.map((feature, index) => {
            const isLeft = index % 2 === 0
            const gradientDirection = isLeft ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative w-full h-[70vh] rounded-lg overflow-hidden"
              >
                {/* Background Image */}
                <Image 
                  src={companyInfo.product.media.screenshots[index]} 
                  alt={feature.title}
                  fill
                  className="object-cover opacity-95"
                />
                <div className={`absolute inset-0 ${gradientDirection} from-black via-black/70 to-transparent`} />
                
                {/* Text Overlay */}
                <div className={`absolute inset-0 flex items-center p-8 md:p-16 ${isLeft ? 'justify-start' : 'justify-end'}`}>
                  <div className="max-w-2xl">
                    <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">
                      {feature.title}
                    </h3>
                    <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Waiting List Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            {companyInfo.product.waitlist.title}
          </h3>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 font-light">
            {companyInfo.product.waitlist.description}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={status === 'loading'}
              className="flex-1 px-6 py-4 bg-white text-black text-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-10 py-4 bg-white text-black text-lg font-semibold hover:bg-gray-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {status === 'loading' ? 'Submitting...' : companyInfo.product.waitlist.buttonText}
            </button>
          </form>

          {/* Status Message */}
          {message && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 text-lg ${
                status === 'success' ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {message}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  )
}

