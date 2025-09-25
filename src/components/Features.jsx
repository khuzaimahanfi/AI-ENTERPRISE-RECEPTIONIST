import React from 'react'

function Features() {
  const features = [
    {
      icon: 'schedule',
      title: 'Deploy in 2 Weeks, Not Months',
      description: 'Get up and running fast with no-code tools and flexible APIs. Most customers launch in under 14 days — no engineers required.',
      metrics: '14-day average setup'
    },
    {
      icon: 'record_voice_over',
      title: 'Human-Like Voice with <200ms Latency',
      description: 'Deliver natural conversations with multilingual agents, ultra-low latency, and guaranteed uptime. Responses are fast, clear, and reliable.',
      metrics: '99.9% uptime guaranteed'
    },
    {
      icon: 'support_agent',
      title: 'Dedicated Enterprise Support',
      description: 'AI engineers, telephony specialists, solution architects, and customer success managers ensure your agents are reliable and operational.',
      metrics: '24/7 expert support'
    },
    {
      icon: 'savings',
      title: 'Maximum Performance, Minimum Cost',
      description: 'Affordable solutions for large teams with no add-ons or surprise fees. Run enterprise-grade calls starting at just $0.05/min.',
      metrics: '85% cost reduction'
    },
    {
      icon: 'integration_instructions',
      title: 'Complete AI Voice OS',
      description: 'One platform to automate, manage, and scale every phone conversation — from routing to resolution. Everything you need in one unified tool.',
      metrics: '200+ integrations'
    },
    {
      icon: 'security',
      title: 'Enterprise-Level Security',
      description: 'SOC2, HIPAA, GDPR-compliant with built-in privacy protections. Your sensitive data is handled securely across every interaction.',
      metrics: 'Full compliance'
    }
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">Enterprise Features</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Everything You Need for Scale
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Built for enterprise teams who need reliability, security, and performance at scale.
          </p>
        </div>
        
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="relative group">
              <div className="flex flex-col items-start p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 dark:bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-2xl">{feature.icon}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
                <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 dark:bg-primary/20 text-primary">
                  {feature.metrics}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features