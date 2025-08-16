import React from 'react';
import { Wrench } from 'lucide-react';

const MaintenanceOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Blurred background */}
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"></div>
      
      {/* Maintenance content */}
      <div className="relative z-10 text-center px-6 py-12 max-w-md mx-auto">
        <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 shadow-2xl">
          {/* Animated maintenance icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center animate-pulse">
                <Wrench className="w-10 h-10 text-red-500 animate-bounce" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-white mb-4">
            Under Maintenance
          </h1>

          {/* Description */}
          <p className="text-gray-300 mb-8 leading-relaxed">
            We're currently performing scheduled maintenance to improve your experience. 
            We'll be back online shortly.
          </p>

          {/* Contact info */}
          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
            <p className="text-sm text-gray-400 mb-2">
              For urgent matters, contact us:
            </p>
            <a 
              href="mailto:doomwalletofficial@gmail.com"
              className="text-red-500 hover:text-red-400 transition-colors text-sm font-medium"
            >
              doomwalletofficial@gmail.com
            </a>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-16 h-16 bg-red-500/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-16 h-16 bg-red-500/10 rounded-full blur-xl"></div>
        </div>

        {/* Additional status text */}
        <p className="text-xs text-gray-500 mt-4">
          Thank you for your patience while we make improvements
        </p>
      </div>
    </div>
  );
};

export default MaintenanceOverlay;