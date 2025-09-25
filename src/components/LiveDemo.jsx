import React, { useState, useEffect } from 'react';

const LiveDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);

  const demoScenarios = [
    {
      title: 'Healthcare Appointment Scheduling',
      industry: 'Healthcare',
      description: 'Watch how AI Receptionist handles patient calls with HIPAA compliance',
      steps: [
        { speaker: 'Caller', message: 'Hi, I need to schedule an appointment with Dr. Smith.' },
        { speaker: 'AI', message: 'Good morning! I\'d be happy to help you schedule with Dr. Smith. May I have your name and date of birth for verification?' },
        { speaker: 'Caller', message: 'John Doe, March 15th, 1985.' },
        { speaker: 'AI', message: 'Thank you, Mr. Doe. I see you\'re an existing patient. Dr. Smith has availability next Tuesday at 2 PM or Thursday at 10 AM. Which works better for you?' },
        { speaker: 'Caller', message: 'Tuesday at 2 PM sounds perfect.' },
        { speaker: 'AI', message: 'Perfect! I\'ve scheduled your appointment for Tuesday, January 23rd at 2:00 PM with Dr. Smith. You\'ll receive a confirmation text shortly. Is there anything else I can help you with?' }
      ]
    },
    {
      title: 'Real Estate Lead Qualification',
      industry: 'Real Estate',
      description: 'See how the AI qualifies leads and schedules property viewings',
      steps: [
        { speaker: 'Caller', message: 'I saw your listing for the house on Oak Street. Is it still available?' },
        { speaker: 'AI', message: 'Yes, the beautiful 3-bedroom home at 123 Oak Street is still available! I\'d love to help you learn more about it. Are you looking to buy or just browsing?' },
        { speaker: 'Caller', message: 'We\'re actively looking to buy. We\'re pre-approved for up to $400,000.' },
        { speaker: 'AI', message: 'That\'s wonderful! This home is listed at $385,000, so it fits perfectly in your budget. Would you like to schedule a viewing? I can check our agent Mike\'s availability.' },
        { speaker: 'Caller', message: 'Yes, that would be great. How about this weekend?' },
        { speaker: 'AI', message: 'I have Saturday at 11 AM or Sunday at 3 PM available. I\'ll also send you a virtual tour link and neighborhood information. Which time works better?' }
      ]
    },
    {
      title: 'E-commerce Order Support',
      industry: 'E-commerce',
      description: 'Experience AI handling order inquiries and customer support',
      steps: [
        { speaker: 'Caller', message: 'Hi, I need to check on my order status. My order number is #12345.' },
        { speaker: 'AI', message: 'I\'d be happy to check on order #12345 for you. Let me pull that up... I see your order for the wireless headphones was shipped yesterday and should arrive by Friday. Would you like the tracking number?' },
        { speaker: 'Caller', message: 'Yes please, and can I change the delivery address?' },
        { speaker: 'AI', message: 'Your tracking number is 1Z999AA1234567890. Since the package is in transit, I\'ll connect you with our shipping specialist who can attempt to reroute it. One moment please.' },
        { speaker: 'Caller', message: 'Actually, never mind. The original address is fine.' },
        { speaker: 'AI', message: 'No problem! Your order will arrive at the original address by Friday. Is there anything else I can help you with today?' }
      ]
    }
  ];

  const [selectedScenario, setSelectedScenario] = useState(0);

  useEffect(() => {
    if (isPlaying && currentStep < demoScenarios[selectedScenario].steps.length) {
      const timer = setTimeout(() => {
        const newMessage = demoScenarios[selectedScenario].steps[currentStep];
        setChatMessages(prev => [...prev, newMessage]);
        setCurrentStep(prev => prev + 1);
      }, 2000);

      return () => clearTimeout(timer);
    } else if (currentStep >= demoScenarios[selectedScenario].steps.length) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, selectedScenario]);

  const startDemo = (scenarioIndex) => {
    setSelectedScenario(scenarioIndex);
    setChatMessages([]);
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const resetDemo = () => {
    setIsPlaying(false);
    setChatMessages([]);
    setCurrentStep(0);
  };

  const features = [
    {
      title: 'Natural Conversations',
      description: 'Speaks and responds like a human receptionist',
      icon: 'chat_bubble'
    },
    {
      title: 'Real-time Processing',
      description: 'Understands context and responds instantly',
      icon: 'flash_on'
    },
    {
      title: 'System Integration',
      description: 'Connects to your existing tools and databases',
      icon: 'integration_instructions'
    },
    {
      title: 'Smart Escalation',
      description: 'Knows when to transfer to human agents',
      icon: 'support_agent'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">Live Demo</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            See AI Receptionist in Action
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            Experience real conversations across different industries. See how the AI handles complex scenarios with natural, professional responses.
          </p>
        </div>

        {/* Demo Interface */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Left Side - Scenario Selection */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Choose a Scenario:
            </h3>
            
            {demoScenarios.map((scenario, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedScenario === index
                    ? 'border-primary bg-primary/5 dark:bg-primary/10'
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                onClick={() => !isPlaying && setSelectedScenario(index)}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    selectedScenario === index ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}>
                    <span className="material-symbols-outlined">
                      {scenario.industry === 'Healthcare' ? 'medical_services' :
                       scenario.industry === 'Real Estate' ? 'home' : 'shopping_cart'}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {scenario.title}
                      </h4>
                      <span className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                        {scenario.industry}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {scenario.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Demo Controls */}
            <div className="flex gap-4">
              <button
                onClick={() => startDemo(selectedScenario)}
                disabled={isPlaying}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
                <span>{isPlaying ? 'Playing...' : 'Start Demo'}</span>
              </button>
              
              <button
                onClick={resetDemo}
                className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Right Side - Chat Interface */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium text-gray-900 dark:text-white">
                AI Receptionist - {demoScenarios[selectedScenario].industry}
              </span>
            </div>
            
            <div className="h-96 overflow-y-auto py-4 space-y-4">
              {chatMessages.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="material-symbols-outlined text-primary text-2xl">smart_toy</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Select a scenario and click "Start Demo" to begin the conversation.
                  </p>
                </div>
              ) : (
                chatMessages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.speaker === 'AI' ? 'justify-start' : 'justify-end'} animate-fade-in`}
                  >
                    <div className={`max-w-xs px-4 py-3 rounded-lg ${
                      message.speaker === 'AI'
                        ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                        : 'bg-primary text-white'
                    }`}>
                      <div className="text-xs font-medium mb-1 opacity-75">
                        {message.speaker}
                      </div>
                      <div className="text-sm">
                        {message.message}
                      </div>
                    </div>
                  </div>
                ))
              )}
              
              {isPlaying && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-gray-700 px-4 py-3 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      </div>
                      <span className="text-xs text-gray-500">AI is typing...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-primary text-xl">{feature.icon}</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Try It Yourself?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Start your free trial and set up your AI receptionist in minutes.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors">
            <span>Start Free Trial</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LiveDemo;