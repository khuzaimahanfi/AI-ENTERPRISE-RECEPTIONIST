import React from 'react'
import { Link } from 'react-router-dom'

function Pricing() {
  const plans = [
    {
      name: 'Basic',
      price: '$49',
      period: '/month',
      description: 'For small teams and startups.',
      buttonText: 'Get Started',
      buttonClass: 'bg-primary/10 dark:bg-primary/20 text-primary hover:bg-primary/20 dark:hover:bg-primary/30',
      features: [
        'Up to 500 calls',
        'Basic reporting', 
        'Email support'
      ]
    },
    {
      name: 'Pro',
      price: '$99',
      period: '/month',
      description: 'For growing businesses.',
      buttonText: 'Get Started',
      buttonClass: 'bg-primary text-white shadow-md hover:bg-primary/90',
      isPopular: true,
      features: [
        'Up to 2,000 calls',
        'Advanced reporting',
        'Priority support',
        'Custom integrations'
      ]
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large-scale deployments.',
      buttonText: 'Contact Sales',
      buttonClass: 'bg-primary/10 dark:bg-primary/20 text-primary hover:bg-primary/20 dark:hover:bg-primary/30',
      features: [
        'Unlimited calls',
        'Dedicated account manager',
        '24/7 support',
        'Custom features'
      ]
    }
  ];

  const faqs = [
    {
      question: 'What is AI Receptionist?',
      answer: 'AI Receptionist is an AI-powered receptionist service that handles your calls, schedules appointments, and more, so you can focus on your business.',
      isOpen: true
    },
    {
      question: 'How does the free trial work?',
      answer: 'You can try any of our paid plans free for 14 days. No credit card required. At the end of your trial, you can choose to upgrade to a paid plan or downgrade to the free plan.',
      isOpen: false
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, including Visa, Mastercard, and American Express. For Enterprise plans, we can also accommodate invoicing and bank transfers.',
      isOpen: false
    }
  ];

  return (
    <>
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
              Choose the plan that's right for you
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">
              Join thousands of businesses who trust AI Receptionist to handle their calls.
            </p>
          </div>
          
          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-8">
            {plans.map((plan, index) => (
              <div 
                key={index} 
                className={`flex flex-col rounded-xl shadow-lg ${
                  plan.isPopular 
                    ? 'relative border-2 border-primary bg-white dark:bg-background-dark shadow-2xl' 
                    : 'border border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-background-dark'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 right-0 m-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-primary/10 dark:bg-primary/20 text-primary">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-4 flex items-baseline text-gray-900 dark:text-white">
                    <span className="text-5xl font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="ml-1 text-xl font-semibold">
                        {plan.period}
                      </span>
                    )}
                  </p>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {plan.description}
                  </p>
                </div>
                
                <div className="flex flex-col p-8 pt-0">
                  {plan.name === 'Enterprise' ? (
                    <button className={`w-full rounded-lg py-3 px-6 text-sm font-bold transition-colors ${plan.buttonClass}`}>
                      {plan.buttonText}
                    </button>
                  ) : (
                    <Link 
                      to="/free-trial"
                      className={`w-full rounded-lg py-3 px-6 text-sm font-bold transition-colors text-center ${plan.buttonClass}`}
                    >
                      {plan.buttonText}
                    </Link>
                  )}
                  
                  <ul className="mt-8 space-y-4" role="list">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <div className="flex-shrink-0">
                          <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </div>
                        <p className="ml-3 text-base text-gray-700 dark:text-gray-300">
                          {feature}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white/50 dark:bg-gray-900/50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          
          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <details 
                key={index}
                className="group rounded-lg bg-white dark:bg-gray-800/30 p-6 border border-gray-200/80 dark:border-gray-700/80" 
                open={faq.isOpen}
              >
                <summary className="flex cursor-pointer items-center justify-between">
                  <h5 className="font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </h5>
                  <span className="relative h-6 w-6 flex-shrink-0">
                    <svg className="h-6 w-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Pricing