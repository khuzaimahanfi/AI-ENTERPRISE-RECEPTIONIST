import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Define the Purpose',
      description: 'Choose what your agent will handle: booking, support, lead qualification, FAQs, and more. Start from a template or build from scratch with your scripts, calendar links, or CRM data.',
      icon: 'target',
      color: 'bg-blue-500'
    },
    {
      step: '02',
      title: 'Build the Agent',
      description: 'Use the visual builder to create conversations. Add questions, replies, and actions like scheduling or follow-ups. Pick a voice that fits your brand — or use your own.',
      icon: 'build',
      color: 'bg-green-500'
    },
    {
      step: '03',
      title: 'Connect Tools & Automations',
      description: 'Link your CRM, calendar, or tools like Zapier and HubSpot. Add call routing and webhooks so your agent can send updates and trigger actions instantly.',
      icon: 'link',
      color: 'bg-purple-500'
    },
    {
      step: '04',
      title: 'Deploy and Monitor',
      description: 'Test your agent with sample calls. Once it sounds right, go live. Monitor transcripts, performance, and outcomes — and keep improving as you scale.',
      icon: 'rocket_launch',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">Implementation Process</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Launch AI Agents in 4 Simple Steps
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Build and launch AI voice agents in minutes — no code, no engineering. Just four steps to go live, connect your tools, and start handling real conversations 24/7.
          </p>
        </div>

        <div className="mt-16 relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20"></div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  {/* Step number circle */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white font-bold text-xl mb-4 relative z-10">
                    {step.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary mb-4">
                    <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Build Your AI Agent?
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Launch smarter, faster calls with AI Receptionist in minutes. See how it transforms your customer experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white shadow-lg transition-transform hover:scale-105">
              Start Free Trial
            </button>
            <button className="inline-flex h-12 items-center justify-center rounded-lg border-2 border-gray-300 dark:border-gray-600 px-6 text-base font-bold text-gray-900 dark:text-white transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;