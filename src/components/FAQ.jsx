import React, { useState } from 'react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState([]);

  const toggleItem = (index) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      category: 'Getting Started',
      faqs: [
        {
          question: 'How quickly can I set up AI Receptionist?',
          answer: 'Most businesses are up and running within 15 minutes. Our setup wizard guides you through connecting your phone system, configuring basic responses, and customizing your AI\'s personality. Enterprise customers get dedicated onboarding support.'
        },
        {
          question: 'Do I need to change my existing phone system?',
          answer: 'No, AI Receptionist works with your existing phone system. We support VoIP, traditional landlines, and modern cloud-based systems. Our integration team will help ensure seamless compatibility.'
        },
        {
          question: 'What happens during the free trial?',
          answer: 'Your 14-day free trial includes full access to all features, up to 100 calls, and dedicated support. No credit card required. After the trial, choose the plan that fits your business needs.'
        }
      ]
    },
    {
      category: 'Features & Capabilities',
      faqs: [
        {
          question: 'Can the AI handle complex customer inquiries?',
          answer: 'Yes, our advanced AI can handle appointment scheduling, order status checks, basic troubleshooting, information requests, and call routing. For complex issues, it seamlessly transfers to human agents with full context.'
        },
        {
          question: 'Does it work in multiple languages?',
          answer: 'AI Receptionist supports 40+ languages and can automatically detect the caller\'s language. It maintains natural conversations and cultural nuances appropriate for each market.'
        },
        {
          question: 'How does appointment scheduling work?',
          answer: 'The AI connects to your calendar system (Google, Outlook, Calendly, etc.) and can check availability, book appointments, send confirmations, and handle rescheduling - all in natural conversation.'
        }
      ]
    },
    {
      category: 'Integration & Technical',
      faqs: [
        {
          question: 'Which systems does AI Receptionist integrate with?',
          answer: 'We integrate with 200+ popular business tools including Salesforce, HubSpot, Google Workspace, Microsoft 365, Slack, and major phone systems. Our API also allows custom integrations.'
        },
        {
          question: 'Is my business data secure?',
          answer: 'Absolutely. We\'re SOC 2 Type II compliant, HIPAA-ready, and GDPR compliant. All data is encrypted in transit and at rest. We never share or sell customer data.'
        },
        {
          question: 'What happens if the internet goes down?',
          answer: 'AI Receptionist includes failover protection. Calls automatically route to your backup numbers or voicemail. Our 99.9% uptime SLA ensures maximum reliability.'
        }
      ]
    },
    {
      category: 'Pricing & Plans',
      faqs: [
        {
          question: 'What\'s included in each plan?',
          answer: 'Starter includes basic call handling for 500 calls/month. Professional adds advanced features like CRM integration for 2,000 calls. Enterprise includes unlimited calls, custom integrations, and dedicated support.'
        },
        {
          question: 'Are there any setup or hidden fees?',
          answer: 'No setup fees or hidden costs. Pay only for your selected plan. Enterprise customers may have custom implementation fees for complex integrations, discussed upfront.'
        },
        {
          question: 'Can I change plans anytime?',
          answer: 'Yes, upgrade or downgrade anytime. Changes take effect immediately, and we\'ll prorate any billing adjustments. No contracts or long-term commitments required.'
        }
      ]
    },
    {
      category: 'Industry-Specific',
      faqs: [
        {
          question: 'Is AI Receptionist suitable for healthcare practices?',
          answer: 'Yes, we\'re HIPAA-compliant and designed for healthcare workflows. The AI can handle appointment scheduling, insurance verification basics, and patient callbacks while maintaining strict privacy standards.'
        },
        {
          question: 'How does it work for legal firms?',
          answer: 'Legal-specific features include conflict checking integration, case inquiry handling, consultation scheduling, and Bar-compliant confidentiality measures. The AI understands legal terminology and procedures.'
        },
        {
          question: 'Can it handle e-commerce customer support?',
          answer: 'Absolutely. The AI can check order status, handle returns and exchanges, answer product questions, and escalate complex issues. Integration with Shopify, WooCommerce, and major platforms included.'
        }
      ]
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Get answers to common questions about AI Receptionist setup, features, and pricing.
          </p>
        </div>

        <div className="mt-16 space-y-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
              <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {category.category}
                </h3>
              </div>
              
              <div className="p-6 space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const itemIndex = `${categoryIndex}-${faqIndex}`;
                  const isOpen = openItems.includes(itemIndex);
                  
                  return (
                    <div key={faqIndex} className="border-b border-gray-100 dark:border-gray-800 last:border-0 pb-4 last:pb-0">
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full text-left flex items-center justify-between py-2 focus:outline-none group"
                      >
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                          {faq.question}
                        </h4>
                        <span className={`material-symbols-outlined text-gray-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}>
                          expand_more
                        </span>
                      </button>
                      
                      {isOpen && (
                        <div className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-16 text-center bg-white dark:bg-gray-900 rounded-xl p-8 border border-gray-200 dark:border-gray-800">
          <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-primary text-2xl">support_agent</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Our support team is here to help you get the most out of AI Receptionist.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              <span className="material-symbols-outlined text-lg">chat</span>
              <span>Start Live Chat</span>
            </button>
            
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <span className="material-symbols-outlined text-lg">mail</span>
              <span>Email Support</span>
            </button>
          </div>
          
          <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Average response time: &lt;2 hours • Available 24/7
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;