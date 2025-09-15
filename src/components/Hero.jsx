import React from 'react';
import { ArrowRight, CheckCircle, Zap, Shield, Download } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  const features = [
    { icon: Zap, text: "Generate CV in under 5 minutes" },
    { icon: Shield, text: "ATS-compatible templates" },
    { icon: Download, text: "Instant PDF download" },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-transparent"></div>
      
      <div className="relative max-w-5xl mx-auto px-4 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Instantly Generate
            <span className="text-primary block">Stunning CVs</span>
            <span className="text-2xl md:text-3xl lg:text-4xl font-normal text-gray-600 block mt-2">
              Land Your Dream Job
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Create professional, ATS-compatible CVs in minutes with our smart form and beautiful templates. 
            No design skills required.
          </p>

          {/* Features list */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-700">
                <feature.icon className="w-5 h-5 text-primary" />
                <span className="text-sm md:text-base">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button 
              onClick={onGetStarted}
              className="btn-primary flex items-center gap-2 text-lg px-8 py-4 w-full sm:w-auto"
            >
              Create My CV
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
              Browse Templates
            </button>
          </div>

          {/* Pricing info */}
          <div className="inline-flex items-center gap-2 bg-surface rounded-full px-6 py-3 shadow-card">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700">
              <span className="font-semibold text-primary">$1 per CV</span> • Premium templates available
            </span>
          </div>
        </div>

        {/* Demo preview */}
        <div className="mt-16 relative">
          <div className="max-w-4xl mx-auto">
            <div className="bg-surface rounded-lg shadow-card p-8 border border-gray-100">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-4">
                    Simple 3-Step Process
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">1</div>
                      <span className="text-gray-700">Fill out the guided form</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">2</div>
                      <span className="text-gray-700">Choose your template</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">3</div>
                      <span className="text-gray-700">Download your CV</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-md p-6 text-center">
                  <div className="w-16 h-20 bg-white rounded shadow-sm mx-auto mb-3 flex items-center justify-center">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-gray-600 text-sm">Your professional CV ready in minutes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;