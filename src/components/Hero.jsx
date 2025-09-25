import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[600px] pt-16">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{
          backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuByYiXC-_hetEb4K1EM-lHaH84pBs3WcObTRNGzr-48mPoOqBUqJBPoPfC2Q0XDSxV4bQZT_Merr8HFEOP_xwE6VixSCjV6ImQ3-atOcXPirVX-y4j8ArMaCmNjP35uR6SSbwrsjClySOKv-zHjvZbskvz5oXrkPDoScr4N2ry6iL6w7WWv8ioxerWwIsfl81IVzPlqvOE87hN_Tz9uRjzPtNUVpEBfUcjmKV_VrtF-it9Wp4F_Y3Cggq_hB-9xSdlK463LsNPolg")'
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background-light/80 via-background-light/20 to-transparent dark:from-background-dark/80 dark:via-background-dark/20"></div>
      <div className="relative z-0 flex h-full items-center justify-center text-center">
        <div className="container mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
            Enterprise-Ready AI Receptionist for Automated Customer Service
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
            Deploy AI receptionists in just 2 weeks, not months. Handle 10,000+ calls monthly with human-like conversations, &lt;200ms response time, and 99.9% uptime.
          </p>
          
          {/* Key Metrics */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm rounded-lg p-3">
              <div className="text-2xl font-bold text-primary">5M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Calls Handled</div>
            </div>
            <div className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm rounded-lg p-3">
              <div className="text-2xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
            </div>
            <div className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm rounded-lg p-3">
              <div className="text-2xl font-bold text-primary">85%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Cost Reduction</div>
            </div>
            <div className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm rounded-lg p-3">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Availability</div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Link 
              to="/free-trial"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark"
            >
              Start Free Trial
            </Link>
            <Link 
              to="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-white/20 dark:border-gray-700 px-6 text-base font-bold text-gray-900 dark:text-white backdrop-blur-sm transition-colors hover:bg-white/10 dark:hover:bg-gray-800/50"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero