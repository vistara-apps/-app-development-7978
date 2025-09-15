import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react';

const CVForm = ({ onSubmit, onBack, initialData = {} }) => {
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: initialData.fullName || '',
    email: initialData.email || '',
    phone: initialData.phone || '',
    location: initialData.location || '',
    website: initialData.website || '',
    summary: initialData.summary || '',
    
    // Experience
    experience: initialData.experience || [
      { title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' }
    ],
    
    // Education
    education: initialData.education || [
      { degree: '', school: '', location: '', startDate: '', endDate: '', gpa: '' }
    ],
    
    // Skills
    skills: initialData.skills || [''],
    
    // Additional sections
    languages: initialData.languages || [''],
    certifications: initialData.certifications || [''],
  });

  const [currentSection, setCurrentSection] = useState(0);
  const sections = ['Personal', 'Experience', 'Education', 'Skills'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (arrayName, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index 
          ? typeof item === 'string' 
            ? value 
            : { ...item, [field]: value }
          : item
      )
    }));
  };

  const addArrayItem = (arrayName, defaultItem = '') => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], defaultItem]
    }));
  };

  const removeArrayItem = (arrayName, index) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderPersonalSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900">Personal Information</h2>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
          <input
            type="text"
            required
            className="form-input"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
          <input
            type="email"
            required
            className="form-input"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input
            type="tel"
            className="form-input"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            className="form-input"
            value={formData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            placeholder="City, State"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Website/Portfolio</label>
        <input
          type="url"
          className="form-input"
          value={formData.website}
          onChange={(e) => handleInputChange('website', e.target.value)}
          placeholder="https://yourwebsite.com"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary</label>
        <textarea
          className="form-input h-32"
          value={formData.summary}
          onChange={(e) => handleInputChange('summary', e.target.value)}
          placeholder="Brief overview of your professional background and key achievements..."
        />
      </div>
    </div>
  );

  const renderExperienceSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Work Experience</h2>
        <button
          type="button"
          onClick={() => addArrayItem('experience', { 
            title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' 
          })}
          className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      {formData.experience.map((exp, index) => (
        <div key={index} className="bg-gray-50 rounded-lg p-6 relative">
          {formData.experience.length > 1 && (
            <button
              type="button"
              onClick={() => removeArrayItem('experience', index)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
              <input
                type="text"
                required
                className="form-input"
                value={exp.title}
                onChange={(e) => handleArrayChange('experience', index, 'title', e.target.value)}
                placeholder="Software Engineer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
              <input
                type="text"
                required
                className="form-input"
                value={exp.company}
                onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)}
                placeholder="Tech Company Inc."
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                type="month"
                className="form-input"
                value={exp.startDate}
                onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                type="month"
                className="form-input"
                value={exp.endDate}
                onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)}
                disabled={exp.current}
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => handleArrayChange('experience', index, 'current', e.target.checked)}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                Current Position
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              className="form-input h-24"
              value={exp.description}
              onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)}
              placeholder="• Achieved X by implementing Y
• Led team of Z to deliver..."
            />
          </div>
        </div>
      ))}
    </div>
  );

  const renderEducationSection = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Education</h2>
        <button
          type="button"
          onClick={() => addArrayItem('education', { 
            degree: '', school: '', location: '', startDate: '', endDate: '', gpa: '' 
          })}
          className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      {formData.education.map((edu, index) => (
        <div key={index} className="bg-gray-50 rounded-lg p-6 relative">
          {formData.education.length > 1 && (
            <button
              type="button"
              onClick={() => removeArrayItem('education', index)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Degree/Certificate *</label>
              <input
                type="text"
                required
                className="form-input"
                value={edu.degree}
                onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)}
                placeholder="Bachelor of Science in Computer Science"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">School/Institution *</label>
              <input
                type="text"
                required
                className="form-input"
                value={edu.school}
                onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)}
                placeholder="University of Technology"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Year</label>
              <input
                type="month"
                className="form-input"
                value={edu.startDate}
                onChange={(e) => handleArrayChange('education', index, 'startDate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Year</label>
              <input
                type="month"
                className="form-input"
                value={edu.endDate}
                onChange={(e) => handleArrayChange('education', index, 'endDate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">GPA (Optional)</label>
              <input
                type="text"
                className="form-input"
                value={edu.gpa}
                onChange={(e) => handleArrayChange('education', index, 'gpa', e.target.value)}
                placeholder="3.8/4.0"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSkillsSection = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900">Skills & Additional Information</h2>
      
      <div>
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm font-medium text-gray-700">Technical Skills</label>
          <button
            type="button"
            onClick={() => addArrayItem('skills', '')}
            className="flex items-center gap-1 text-primary hover:text-primary/80 text-sm font-medium"
          >
            <Plus className="w-3 h-3" />
            Add Skill
          </button>
        </div>
        <div className="space-y-2">
          {formData.skills.map((skill, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                className="form-input flex-1"
                value={skill}
                onChange={(e) => handleArrayChange('skills', index, null, e.target.value)}
                placeholder="JavaScript, React, Node.js..."
              />
              {formData.skills.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('skills', index)}
                  className="text-gray-400 hover:text-red-500 p-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm font-medium text-gray-700">Languages</label>
          <button
            type="button"
            onClick={() => addArrayItem('languages', '')}
            className="flex items-center gap-1 text-primary hover:text-primary/80 text-sm font-medium"
          >
            <Plus className="w-3 h-3" />
            Add Language
          </button>
        </div>
        <div className="space-y-2">
          {formData.languages.map((language, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                className="form-input flex-1"
                value={language}
                onChange={(e) => handleArrayChange('languages', index, null, e.target.value)}
                placeholder="English (Native), Spanish (Fluent)..."
              />
              {formData.languages.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('languages', index)}
                  className="text-gray-400 hover:text-red-500 p-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm font-medium text-gray-700">Certifications</label>
          <button
            type="button"
            onClick={() => addArrayItem('certifications', '')}
            className="flex items-center gap-1 text-primary hover:text-primary/80 text-sm font-medium"
          >
            <Plus className="w-3 h-3" />
            Add Certification
          </button>
        </div>
        <div className="space-y-2">
          {formData.certifications.map((cert, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                className="form-input flex-1"
                value={cert}
                onChange={(e) => handleArrayChange('certifications', index, null, e.target.value)}
                placeholder="AWS Certified Developer, PMP..."
              />
              {formData.certifications.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeArrayItem('certifications', index)}
                  className="text-gray-400 hover:text-red-500 p-2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0: return renderPersonalSection();
      case 1: return renderExperienceSection();
      case 2: return renderEducationSection();
      case 3: return renderSkillsSection();
      default: return renderPersonalSection();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        {/* Progress indicator */}
        <div className="flex items-center justify-between mb-8">
          {sections.map((section, index) => (
            <div key={section} className="flex items-center">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  index <= currentSection 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index + 1}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                index === currentSection ? 'text-primary' : 'text-gray-500'
              }`}>
                {section}
              </span>
              {index < sections.length - 1 && (
                <div className={`w-8 md:w-16 h-0.5 mx-4 ${
                  index < currentSection ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="card mb-8">
          {renderCurrentSection()}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
            disabled={currentSection === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {currentSection < sections.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentSection(currentSection + 1)}
              className="btn-primary flex items-center gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              className="btn-primary flex items-center gap-2"
            >
              Choose Template
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CVForm;