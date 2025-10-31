'use client'

import { useState } from 'react'

export default function EmailSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Add your email service integration here (e.g., Mailchimp, ConvertKit, etc.)
    console.log('Email submitted:', email)
    setSubmitted(true)
    setEmail('')
    
    // Reset message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Join the #mealishmovement
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Get updates on new meals, special offers, and exclusive content delivered to your inbox.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 font-medium"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-orange-600 rounded-full font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >
              {submitted ? '✓ Subscribed!' : 'Subscribe'}
            </button>
          </div>
          {submitted && (
            <p className="mt-4 text-white/90 text-sm">
              Thanks for joining! Check your inbox for confirmation.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
