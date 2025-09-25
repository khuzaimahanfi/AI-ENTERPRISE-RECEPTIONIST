import React from 'react';
import { Link } from 'react-router-dom';

const UseCases = () => {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-base font-semibold uppercase tracking-wider text-primary">Industries & Scenarios</p>
            <h1 className="mt-2 text-4xl font-black tracking-tighter text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">Your AI Receptionist, Your Way</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300">
              Discover how our AI receptionist seamlessly adapts to various industries and business needs, enhancing efficiency and customer satisfaction across the board.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases Grid */}
      <section className="pb-16 sm:pb-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Healthcare Clinics */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 p-6 shadow-sm flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">medical_services</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Healthcare Clinics</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                Automate appointment bookings, send reminders, and answer common patient queries 24/7. Free up your medical staff to focus on patient care, reducing administrative burden and no-shows.
              </p>
            </div>

            {/* Real Estate Agencies */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 p-6 shadow-sm flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">real_estate_agent</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Real Estate Agencies</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                Capture and qualify leads around the clock. Schedule property viewings and answer questions about listings instantly, ensuring you never miss a potential client.
              </p>
            </div>

            {/* Salons & Spas */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 p-6 shadow-sm flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">content_cut</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Salons & Spas</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                Allow clients to book their favorite services and stylists anytime. The AI manages your calendar, sends appointment confirmations, and handles rescheduling requests effortlessly.
              </p>
            </div>

            {/* Law Firms */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 p-6 shadow-sm flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">gavel</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Law Firms</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                Provide a professional first point of contact. The AI can screen calls, schedule initial consultations, and provide basic information, ensuring client confidentiality and efficient case management.
              </p>
            </div>

            {/* Home Services */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 p-6 shadow-sm flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">construction</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Home Services</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                From plumbing to HVAC, our AI can handle customer service calls, schedule service appointments based on technician availability, and dispatch emergency requests efficiently.
              </p>
            </div>

            {/* Small Businesses */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 p-6 shadow-sm flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">storefront</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">Small Businesses</h3>
              <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
                Create a big-business image on a small-business budget. Handle inquiries about hours, location, and services, ensuring every customer feels valued and attended to.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white/50 dark:bg-gray-900/50 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Ready to Transform Your Business?</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Find out how our AI Receptionist can be tailored to your specific needs. Start with a free trial and experience the difference.
          </p>
          <div className="mt-8">
            <Link 
              to="/free-trial"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark"
            >
              Start Your Free Trial
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default UseCases;