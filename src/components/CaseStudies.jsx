import React, { useState } from 'react';

const CaseStudies = () => {
  const [activeCase, setActiveCase] = useState(0);

  const caseStudies = [
    {
      category: 'Healthcare',
      company: 'MediCare Plus',
      size: '200-500 employees',
      industry: 'Healthcare',
      logo: '🏥',
      metrics: {
        efficiency: '+75%',
        calls: '25K+',
        satisfaction: '+40%',
        cost: '-60%'
      },
      results: [
        '75% boost in appointment scheduling efficiency',
        '40% reduction in no-show rates', 
        '3x more qualified appointments booked',
        '60% cost reduction in front desk operations'
      ],
      description: 'MediCare Plus integrated our AI receptionist to optimize appointment management and minimize patient wait times. By automating scheduling and follow-ups, they transformed patient experiences and operational productivity.',
      useCases: ['Appointment Scheduling', 'Patient Follow-ups', 'Insurance Verification', 'Prescription Refills']
    },
    {
      category: 'Real Estate',
      company: 'Premier Realty Group',
      size: '50-200 employees', 
      industry: 'Real Estate',
      logo: '🏢',
      metrics: {
        leads: '+120%',
        conversion: '+85%',
        response: '24/7',
        cost: '-70%'
      },
      results: [
        '120% increase in qualified leads captured',
        '85% improvement in lead response time',
        '24/7 availability for property inquiries',
        '70% reduction in lead qualification costs'
      ],
      description: 'Premier Realty Group deployed our AI to capture and qualify leads around the clock. The system schedules property viewings and answers listing questions instantly, ensuring no potential client is missed.',
      useCases: ['Lead Qualification', 'Property Inquiries', 'Showing Scheduling', 'Market Information']
    },
    {
      category: 'Legal Services',
      company: 'LawFirm Associates',
      size: '100-300 employees',
      industry: 'Legal',
      logo: '⚖️',
      metrics: {
        consultations: '+200%',
        efficiency: '+65%',
        availability: '24/7',
        satisfaction: '+50%'
      },
      results: [
        '200% more initial consultations scheduled',
        '65% improvement in client intake efficiency',
        '24/7 professional client screening',
        '50% increase in client satisfaction scores'
      ],
      description: 'LawFirm Associates uses our AI for professional first-point contact. The system screens calls, schedules consultations, and provides basic information while ensuring client confidentiality.',
      useCases: ['Client Screening', 'Consultation Scheduling', 'Legal Information', 'Case Status Updates']
    }
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">Success Stories</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            See How Teams Are Using AI Receptionist
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Explore real-world results from companies automating calls, support, and scheduling. Faster response, lower costs, better outcomes — across industries.
          </p>
        </div>

        {/* Case Study Tabs */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-1 bg-gray-50 dark:bg-gray-800">
            {caseStudies.map((study, index) => (
              <button
                key={index}
                onClick={() => setActiveCase(index)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeCase === index
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {study.category}
              </button>
            ))}
          </div>
        </div>

        {/* Active Case Study */}
        <div className="mt-16">
          {caseStudies.map((study, index) => (
            activeCase === index && (
              <div key={index} className="grid gap-12 lg:grid-cols-2 items-center">
                {/* Content */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{study.logo}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {study.company}
                      </h3>
                      <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>{study.industry}</span>
                        <span>•</span>
                        <span>{study.size}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    {study.description}
                  </p>

                  {/* Use Cases */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Use Cases:</h4>
                    <div className="flex flex-wrap gap-2">
                      {study.useCases.map((useCase, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-sm bg-primary/10 dark:bg-primary/20 text-primary rounded-full"
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Results */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900 dark:text-white">Key Results:</h4>
                    <ul className="space-y-2">
                      {study.results.map((result, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                          <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Metrics Dashboard */}
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-8">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                    Performance Metrics
                  </h4>
                  <div className="grid grid-cols-2 gap-6">
                    {Object.entries(study.metrics).map(([key, value], idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">
                          {value}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                          {key === 'calls' ? 'Monthly Calls' : 
                           key === 'response' ? 'Response Time' :
                           key === 'satisfaction' ? 'Client Satisfaction' :
                           key === 'efficiency' ? 'Efficiency Gain' :
                           key === 'leads' ? 'Lead Increase' :
                           key === 'conversion' ? 'Conversion Rate' :
                           key === 'consultations' ? 'Consultations' :
                           key === 'availability' ? 'Availability' :
                           key === 'cost' ? 'Cost Reduction' : key}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                    <button className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium">
                      <span>Read Full Case Study</span>
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;