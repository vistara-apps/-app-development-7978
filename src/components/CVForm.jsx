import { useState } from "react"
import { FormInput } from "./ui/FormInput"
import { CTAButton } from "./ui/CTAButton"
import { Plus, Trash2 } from "lucide-react"

export function CVForm({ formData, setFormData, onNext }) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { id: 'personal', title: 'Personal Information' },
    { id: 'experience', title: 'Work Experience' },
    { id: 'education', title: 'Education' },
    { id: 'skills', title: 'Skills' },
  ]

  const updatePersonalInfo = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }))
  }

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        { jobTitle: '', company: '', startDate: '', endDate: '', description: '' }
      ]
    }))
  }

  const updateExperience = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }))
  }

  const removeExperience = (index) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }))
  }

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { degree: '', institution: '', graduationYear: '' }
      ]
    }))
  }

  const updateEducation = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }))
  }

  const removeEducation = (index) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }))
  }

  const updateSkills = (skillsString) => {
    setFormData(prev => ({
      ...prev,
      skills: skillsString.split(',').map(skill => skill.trim()).filter(skill => skill)
    }))
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.personalInfo?.fullName && formData.personalInfo?.email
      case 1:
        return formData.experience.length > 0 && formData.experience.some(exp => exp.jobTitle && exp.company)
      case 2:
        return formData.education.length > 0 && formData.education.some(edu => edu.degree && edu.institution)
      case 3:
        return formData.skills.length > 0
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onNext()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <FormInput
              label="Full Name"
              required
              placeholder="John Doe"
              value={formData.personalInfo?.fullName || ''}
              onChange={(value) => updatePersonalInfo('fullName', value)}
            />
            <FormInput
              label="Email Address"
              required
              placeholder="john.doe@example.com"
              value={formData.personalInfo?.email || ''}
              onChange={(value) => updatePersonalInfo('email', value)}
            />
            <FormInput
              label="Phone Number"
              placeholder="+1 (555) 123-4567"
              value={formData.personalInfo?.phone || ''}
              onChange={(value) => updatePersonalInfo('phone', value)}
            />
            <FormInput
              label="Location"
              placeholder="New York, NY"
              value={formData.personalInfo?.location || ''}
              onChange={(value) => updatePersonalInfo('location', value)}
            />
            <FormInput
              label="Professional Summary"
              variant="textarea"
              placeholder="Brief overview of your professional background and key achievements..."
              value={formData.personalInfo?.summary || ''}
              onChange={(value) => updatePersonalInfo('summary', value)}
            />
          </div>
        )

      case 1:
        return (
          <div className="space-y-6">
            {formData.experience.map((exp, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-slate-900">Experience {index + 1}</h3>
                  {formData.experience.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeExperience(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    label="Job Title"
                    placeholder="Software Engineer"
                    value={exp.jobTitle}
                    onChange={(value) => updateExperience(index, 'jobTitle', value)}
                  />
                  <FormInput
                    label="Company"
                    placeholder="Tech Corp"
                    value={exp.company}
                    onChange={(value) => updateExperience(index, 'company', value)}
                  />
                  <FormInput
                    label="Start Date"
                    placeholder="Jan 2020"
                    value={exp.startDate}
                    onChange={(value) => updateExperience(index, 'startDate', value)}
                  />
                  <FormInput
                    label="End Date"
                    placeholder="Present"
                    value={exp.endDate}
                    onChange={(value) => updateExperience(index, 'endDate', value)}
                  />
                </div>
                <FormInput
                  label="Job Description"
                  variant="textarea"
                  placeholder="Describe your key responsibilities and achievements..."
                  value={exp.description}
                  onChange={(value) => updateExperience(index, 'description', value)}
                />
              </div>
            ))}
            <CTAButton
              variant="secondary"
              onClick={addExperience}
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Another Experience
            </CTAButton>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            {formData.education.map((edu, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-slate-900">Education {index + 1}</h3>
                  {formData.education.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeEducation(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput
                    label="Degree"
                    placeholder="Bachelor of Science in Computer Science"
                    value={edu.degree}
                    onChange={(value) => updateEducation(index, 'degree', value)}
                  />
                  <FormInput
                    label="Institution"
                    placeholder="University of Technology"
                    value={edu.institution}
                    onChange={(value) => updateEducation(index, 'institution', value)}
                  />
                  <FormInput
                    label="Graduation Year"
                    placeholder="2020"
                    value={edu.graduationYear}
                    onChange={(value) => updateEducation(index, 'graduationYear', value)}
                  />
                </div>
              </div>
            ))}
            <CTAButton
              variant="secondary"
              onClick={addEducation}
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Another Education
            </CTAButton>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <FormInput
              label="Skills"
              variant="textarea"
              placeholder="Enter your skills separated by commas (e.g., JavaScript, React, Node.js, Python, SQL)"
              value={formData.skills.join(', ')}
              onChange={updateSkills}
            />
            <div className="text-sm text-slate-600">
              <p>Tip: Include both technical and soft skills relevant to your target position.</p>
            </div>
            {formData.skills.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-2">Preview:</h4>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-slate-100 text-slate-700 px-2 py-1 rounded-sm text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index <= currentStep
                    ? 'bg-primary text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    index < currentStep ? 'bg-primary' : 'bg-slate-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <h2 className="text-heading text-center">{steps[currentStep].title}</h2>
      </div>

      {/* Form content */}
      <div className="mb-8">
        {renderStep()}
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between">
        <CTAButton
          variant="secondary"
          onClick={handlePrevious}
          disabled={currentStep === 0}
        >
          Previous
        </CTAButton>
        <CTAButton
          onClick={handleNext}
          disabled={!isStepValid()}
        >
          {currentStep === steps.length - 1 ? 'Select Template' : 'Next'}
        </CTAButton>
      </div>
    </div>
  )
}