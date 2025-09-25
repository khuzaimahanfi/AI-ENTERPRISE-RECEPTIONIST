import React from 'react';

const SocialProof = () => {
  return (
    <section className="py-12 bg-white/50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-8">
            Trusted by 500+ Companies Worldwide
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60 hover:opacity-100 transition-opacity">
            {/* Company logos placeholder - in a real implementation, these would be actual logos */}
            <div className="flex items-center justify-center h-12 w-24 bg-gray-200 dark:bg-gray-700 rounded">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">TechCorp</span>
            </div>
            <div className="flex items-center justify-center h-12 w-24 bg-gray-200 dark:bg-gray-700 rounded">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">MedPlus</span>
            </div>
            <div className="flex items-center justify-center h-12 w-24 bg-gray-200 dark:bg-gray-700 rounded">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">LegalEase</span>
            </div>
            <div className="flex items-center justify-center h-12 w-24 bg-gray-200 dark:bg-gray-700 rounded">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">RealtyPro</span>
            </div>
            <div className="flex items-center justify-center h-12 w-24 bg-gray-200 dark:bg-gray-700 rounded">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">SalonMax</span>
            </div>
            <div className="flex items-center justify-center h-12 w-24 bg-gray-200 dark:bg-gray-700 rounded">
              <span className="text-xs font-bold text-gray-600 dark:text-gray-300">ServiceHub</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;