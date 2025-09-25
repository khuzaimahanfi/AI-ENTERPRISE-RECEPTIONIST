import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle the form submission
    console.log('Form submitted:', formData);
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  return (
    <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form Section */}
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">Contact Us</h1>
            <p className="text-base text-gray-600 dark:text-gray-400">
              We're here to help! Whether you have questions about our services, need support, or just want to chat, we'd love to hear from you. Please fill out the form, and we'll get back to you as soon as possible.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="name">
                Your Name
              </label>
              <input 
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark px-4 py-2 focus:ring-primary focus:border-primary" 
                id="name" 
                placeholder="Enter your name" 
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="email">
                Your Email
              </label>
              <input 
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark px-4 py-2 focus:ring-primary focus:border-primary" 
                id="email" 
                placeholder="Enter your email" 
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="subject">
                Subject
              </label>
              <input 
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark px-4 py-2 focus:ring-primary focus:border-primary" 
                id="subject" 
                placeholder="How can we help you?" 
                type="text"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="message">
                Message
              </label>
              <textarea 
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-background-light dark:bg-background-dark px-4 py-2 focus:ring-primary focus:border-primary" 
                id="message" 
                placeholder="Please describe your inquiry or support request in detail" 
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            
            <button 
              className="w-full py-3 px-4 text-white bg-primary rounded-lg font-semibold hover:bg-primary/90 transition-colors" 
              type="submit"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Support Resources Section */}
        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Support Resources</h2>
            <p className="text-base text-gray-600 dark:text-gray-400 mb-6">
              Explore our resources to find answers to common questions and learn more about our AI receptionist service.
            </p>
            
            <div className="space-y-4">
              <a className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">
                <div className="flex-shrink-0 bg-primary/20 dark:bg-primary/30 p-3 rounded-full">
                  <span className="material-symbols-outlined text-primary">quiz</span>
                </div>
                <div>
                  <h3 className="font-semibold text-black dark:text-white">FAQs</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Find answers to frequently asked questions about our service, features, and pricing.
                  </p>
                </div>
              </a>
              
              <a className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors" href="#">
                <div className="flex-shrink-0 bg-primary/20 dark:bg-primary/30 p-3 rounded-full">
                  <span className="material-symbols-outlined text-primary">menu_book</span>
                </div>
                <div>
                  <h3 className="font-semibold text-black dark:text-white">Knowledge Base</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Access our comprehensive knowledge base with articles, tutorials, and guides.
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Contact Methods Section */}
          <div>
            <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Contact Methods</h2>
            <p className="text-base text-gray-600 dark:text-gray-400 mb-6">
              If you need immediate assistance or prefer to speak with a representative, you can reach us through the following methods:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl">
                <div className="flex-shrink-0 bg-primary/20 dark:bg-primary/30 p-3 rounded-full">
                  <span className="material-symbols-outlined text-primary">call</span>
                </div>
                <div>
                  <h3 className="font-semibold text-black dark:text-white">Phone</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Call us during our business hours for direct support.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl">
                <div className="flex-shrink-0 bg-primary/20 dark:bg-primary/30 p-3 rounded-full">
                  <span className="material-symbols-outlined text-primary">email</span>
                </div>
                <div>
                  <h3 className="font-semibold text-black dark:text-white">Email</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Email us your questions or concerns, and we'll respond promptly.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl">
                <div className="flex-shrink-0 bg-primary/20 dark:bg-primary/30 p-3 rounded-full">
                  <span className="material-symbols-outlined text-primary">chat</span>
                </div>
                <div>
                  <h3 className="font-semibold text-black dark:text-white">Live Chat</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Chat with a support agent in real-time during our live chat hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;