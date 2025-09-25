import React from 'react';

const Integrations = () => {
  const integrationCategories = [
    {
      category: 'CRM & Sales',
      description: 'Connect with your customer management systems',
      integrations: [
        { name: 'Salesforce', icon: '☁️', color: 'bg-blue-500' },
        { name: 'HubSpot', icon: '🧡', color: 'bg-orange-500' },
        { name: 'Pipedrive', icon: '💚', color: 'bg-green-500' },
        { name: 'Zoho CRM', icon: '🔴', color: 'bg-red-500' }
      ]
    },
    {
      category: 'Communication',
      description: 'Integrate with your phone and messaging systems',
      integrations: [
        { name: 'Twilio', icon: '📞', color: 'bg-red-500' },
        { name: 'RingCentral', icon: '💍', color: 'bg-blue-600' },
        { name: 'Vonage', icon: '📱', color: 'bg-purple-500' },
        { name: '3CX', icon: '☎️', color: 'bg-green-600' }
      ]
    },
    {
      category: 'Calendar & Scheduling',
      description: 'Sync with your booking and calendar systems',
      integrations: [
        { name: 'Google Calendar', icon: '📅', color: 'bg-blue-500' },
        { name: 'Cal.com', icon: '📆', color: 'bg-gray-800' },
        { name: 'Calendly', icon: '🗓️', color: 'bg-blue-600' },
        { name: 'Outlook', icon: '📧', color: 'bg-blue-700' }
      ]
    },
    {
      category: 'Automation',
      description: 'Automate workflows and processes',
      integrations: [
        { name: 'Zapier', icon: '⚡', color: 'bg-orange-500' },
        { name: 'Make.com', icon: '🔧', color: 'bg-purple-600' },
        { name: 'Microsoft Flow', icon: '🌊', color: 'bg-blue-600' },
        { name: 'IFTTT', icon: '🔗', color: 'bg-black' }
      ]
    },
    {
      category: 'Healthcare',
      description: 'HIPAA-compliant healthcare integrations',
      integrations: [
        { name: 'Epic', icon: '🏥', color: 'bg-blue-800' },
        { name: 'Cerner', icon: '⚕️', color: 'bg-red-600' },
        { name: 'Athenahealth', icon: '🩺', color: 'bg-green-700' },
        { name: 'Practice Fusion', icon: '💊', color: 'bg-teal-600' }
      ]
    },
    {
      category: 'E-commerce',
      description: 'Connect with online stores and payment systems',
      integrations: [
        { name: 'Shopify', icon: '🛒', color: 'bg-green-600' },
        { name: 'WooCommerce', icon: '🛍️', color: 'bg-purple-700' },
        { name: 'Stripe', icon: '💳', color: 'bg-blue-500' },
        { name: 'Square', icon: '⬜', color: 'bg-black' }
      ]
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">Integrations</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Connect to Your CRM, Telephony & Tools
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            No need to change your existing tools. AI Receptionist connects to your tech stack with enterprise-grade APIs and out-of-the-box integrations. We work with 200+ popular platforms to streamline support, follow-ups, and lead conversions.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {integrationCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {category.category}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                {category.description}
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {category.integrations.map((integration, integrationIndex) => (
                  <div
                    key={integrationIndex}
                    className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                  >
                    <div className={`w-8 h-8 rounded-lg ${integration.color} flex items-center justify-center text-white text-sm`}>
                      {integration.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {integration.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Security & Compliance */}
        <div className="mt-16 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Enterprise-Grade Security & Compliance
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Built for enterprise teams with strict security and compliance requirements.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-primary text-2xl">verified_user</span>
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">SOC 2 Type II</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Compliance</div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-primary text-2xl">health_and_safety</span>
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">HIPAA</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Compliant</div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-primary text-2xl">gpp_good</span>
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">GDPR</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Ready</div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-primary text-2xl">credit_card</span>
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">PCI DSS</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Certified</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            <span>Explore All Integrations</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Integrations;