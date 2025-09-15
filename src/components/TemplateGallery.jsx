import React, { useState } from 'react';
import { ArrowLeft, Crown, Check } from 'lucide-react';

const TemplateGallery = ({ onTemplateSelect, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const templates = [
    {
      id: 1,
      name: 'Modern Professional',
      category: 'business',
      isPremium: false,
      previewUrl: '/api/placeholder/300/400',
      description: 'Clean and professional design perfect for corporate roles'
    },
    {
      id: 2,
      name: 'Creative Designer',
      category: 'creative',
      isPremium: true,
      previewUrl: '/api/placeholder/300/400',
      description: 'Bold and creative layout for design and creative professionals'
    },
    {
      id: 3,
      name: 'Tech Specialist',
      category: 'tech',
      isPremium: false,
      previewUrl: '/api/placeholder/300/400',
      description: 'Technical and structured format ideal for IT professionals'
    },
    {
      id: 4,
      name: 'Executive Premium',
      category: 'business',
      isPremium: true,
      previewUrl: '/api/placeholder/300/400',
      description: 'Elegant and sophisticated design for senior executives'
    },
    {
      id: 5,
      name: 'Minimalist',
      category: 'general',
      isPremium: false,
      previewUrl: '/api/placeholder/300/400',
      description: 'Simple and clean design that works for any industry'
    },
    {
      id: 6,
      name: 'Creative Portfolio',
      category: 'creative',
      isPremium: true,
      previewUrl: '/api/placeholder/300/400',
      description: 'Showcase your creativity with this portfolio-style template'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Templates' },
    { id: 'business', name: 'Business' },
    { id: 'tech', name: 'Technology' },
    { id: 'creative', name: 'Creative' },
    { id: 'general', name: 'General' }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const TemplateCard = ({ template }) => (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Template preview */}
      <div className="relative bg-gray-100 aspect-[3/4] flex items-center justify-center">
        <div className="w-48 h-64 bg-white rounded shadow-sm flex flex-col p-4 text-xs">
          {/* Mock CV preview */}
          <div className="h-4 bg-gray-800 rounded mb-2"></div>
          <div className="h-2 bg-gray-400 rounded w-3/4 mb-4"></div>
          
          <div className="space-y-3 flex-1">
            <div>
              <div className="h-2 bg-gray-600 rounded w-1/2 mb-1"></div>
              <div className="h-1 bg-gray-300 rounded w-full mb-1"></div>
              <div className="h-1 bg-gray-300 rounded w-4/5 mb-1"></div>
              <div className="h-1 bg-gray-300 rounded w-3/4"></div>
            </div>
            
            <div>
              <div className="h-2 bg-gray-600 rounded w-1/2 mb-1"></div>
              <div className="h-1 bg-gray-300 rounded w-full mb-1"></div>
              <div className="h-1 bg-gray-300 rounded w-5/6"></div>
            </div>
            
            <div>
              <div className="h-2 bg-gray-600 rounded w-1/3 mb-1"></div>
              <div className="space-y-1">
                <div className="h-1 bg-gray-300 rounded w-4/5"></div>
                <div className="h-1 bg-gray-300 rounded w-3/5"></div>
                <div className="h-1 bg-gray-300 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
        
        {template.isPremium && (
          <div className="absolute top-3 right-3 bg-accent text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Crown className="w-3 h-3" />
            Premium
          </div>
        )}
      </div>

      {/* Template info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium text-gray-900">{template.name}</h3>
          <span className="text-sm text-gray-500 capitalize bg-gray-100 px-2 py-1 rounded">
            {template.category}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-4">{template.description}</p>
        
        <button
          onClick={() => onTemplateSelect(template)}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4" />
          Use This Template
          {template.isPremium && <span className="text-xs">($1)</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Form
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-4">Choose Your Template</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select from our collection of professional CV templates. All templates are ATS-compatible and designed to make you stand out.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Templates grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredTemplates.map(template => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>

      {/* Info section */}
      <div className="bg-surface rounded-lg shadow-card p-6 text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          All Templates Include:
        </h3>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" />
            ATS-Compatible Format
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" />
            Professional Design
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" />
            Instant PDF Download
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" />
            Mobile Optimized
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateGallery;