import React from 'react'
import { Link } from 'react-router-dom'

function CTA() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-primary/80">
      <div className="container mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Transform Your Business Today
        </h2>
        <p className="mt-4 text-xl text-white/90 max-w-2xl mx-auto">
          Join 10,000+ businesses saving time and improving customer satisfaction with AI Receptionist. 
          Start your free 14-day trial - no credit card required.
        </p>
        
        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">99.9%</div>
            <div className="text-sm text-white/80">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">&lt;15min</div>
            <div className="text-sm text-white/80">Setup</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">24/7</div>
            <div className="text-sm text-white/80">Support</div>
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/free-trial"
            className="inline-flex items-center justify-center gap-2 h-14 px-8 bg-white text-primary font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-lg"
          >
            <span>Start Free Trial</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          
          <button className="inline-flex items-center justify-center gap-2 h-14 px-8 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors text-lg">
            <span className="material-symbols-outlined">play_circle</span>
            <span>Watch Demo</span>
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-8 opacity-80">
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <span className="material-symbols-outlined text-lg">verified_user</span>
            <span>SOC 2 Certified</span>
          </div>
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <span className="material-symbols-outlined text-lg">health_and_safety</span>
            <span>HIPAA Compliant</span>
          </div>
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <span className="material-symbols-outlined text-lg">gpp_good</span>
            <span>GDPR Ready</span>
          </div>
        </div>

        <p className="mt-6 text-sm text-white/70">
          No setup fees • Cancel anytime • 14-day free trial
        </p>
      </div>
    </section>
  )
}

export default CTA