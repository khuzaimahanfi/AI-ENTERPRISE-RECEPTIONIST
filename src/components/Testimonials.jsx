import React, { useState } from 'react';

const Testimonials = () => {
  const [activeTab, setActiveTab] = useState('all');

  const testimonials = [
    {
      id: 1,
      category: 'healthcare',
      name: 'Dr. Sarah Johnson',
      role: 'Practice Manager',
      company: 'Downtown Medical Center',
      avatar: '👩‍⚕️',
      rating: 5,
      text: "AI Receptionist has transformed our patient intake process. We've reduced wait times by 60% and improved patient satisfaction scores significantly. The HIPAA compliance gives us peace of mind.",
      metrics: { metric: 'Wait time reduction', value: '60%' }
    },
    {
      id: 2,
      category: 'real-estate',
      name: 'Mike Rodriguez',
      role: 'Managing Broker',
      company: 'Premier Realty Group',
      avatar: '👨‍💼',
      rating: 5,
      text: "Our lead response time went from hours to seconds. The AI handles property inquiries 24/7 and schedules viewings automatically. We've seen a 40% increase in qualified leads.",
      metrics: { metric: 'Lead increase', value: '40%' }
    },
    {
      id: 3,
      category: 'legal',
      name: 'Jennifer Chen',
      role: 'Senior Partner',
      company: 'Chen & Associates Law',
      avatar: '👩‍⚖️',
      rating: 5,
      text: "Client intake is now seamless. The AI captures all necessary information before the consultation, making our lawyers more efficient. Bar-compliant and secure.",
      metrics: { metric: 'Efficiency gain', value: '45%' }
    },
    {
      id: 4,
      category: 'ecommerce',
      name: 'David Park',
      role: 'E-commerce Director',
      company: 'TechGear Solutions',
      avatar: '👨‍💻',
      rating: 5,
      text: "Customer support costs dropped by 50% while satisfaction increased. The AI handles product questions, order status, and returns perfectly. ROI was achieved in just 2 months.",
      metrics: { metric: 'Cost reduction', value: '50%' }
    },
    {
      id: 5,
      category: 'finance',
      name: 'Amanda Wilson',
      role: 'Branch Manager',
      company: 'First National Bank',
      avatar: '👩‍💼',
      rating: 5,
      text: "Appointment scheduling and basic inquiries are handled flawlessly. The AI maintains our professional standards while reducing staff workload. Compliance features are excellent.",
      metrics: { metric: 'Staff efficiency', value: '35%' }
    },
    {
      id: 6,
      category: 'hospitality',
      name: 'Robert Taylor',
      role: 'Hotel Manager',
      company: 'Grand Plaza Hotel',
      avatar: '🏨',
      rating: 5,
      text: "Guest services are now available 24/7. Room bookings, concierge requests, and local recommendations are handled instantly. Guest satisfaction scores are at an all-time high.",
      metrics: { metric: 'Guest satisfaction', value: '92%' }
    }
  ];

  const categories = [
    { id: 'all', label: 'All Industries', icon: '🌐' },
    { id: 'healthcare', label: 'Healthcare', icon: '⚕️' },
    { id: 'real-estate', label: 'Real Estate', icon: '🏠' },
    { id: 'legal', label: 'Legal', icon: '⚖️' },
    { id: 'ecommerce', label: 'E-commerce', icon: '🛒' },
    { id: 'finance', label: 'Finance', icon: '💰' },
    { id: 'hospitality', label: 'Hospitality', icon: '🏨' }
  ];

  const filteredTestimonials = activeTab === 'all' 
    ? testimonials 
    : testimonials.filter(testimonial => testimonial.category === activeTab);

  const renderStars = (rating) => {
    return Array(rating).fill().map((_, i) => (
      <span key={i} className="text-yellow-400 text-lg">★</span>
    ));
  };

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-wider text-primary">Testimonials</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Trusted by 10,000+ Businesses
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400">
            See how AI Receptionist is transforming customer service across industries with measurable results.
          </p>
        </div>

        {/* Industry Filter Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
                <div className="flex">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-gray-700 dark:text-gray-300 mb-4">
                "{testimonial.text}"
              </blockquote>

              {/* Metric */}
              <div className="bg-primary/10 dark:bg-primary/20 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-primary">
                  {testimonial.metrics.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {testimonial.metrics.metric}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-16 bg-gray-50 dark:bg-gray-800 rounded-xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary">10,000+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Businesses</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">4.9/5</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Uptime SLA</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Support Available</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Ready to Join Them?
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start your free trial today and see results in under 24 hours.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors">
            <span>Start Free Trial</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials