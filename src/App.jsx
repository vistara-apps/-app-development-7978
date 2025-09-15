import { useState } from 'react'
import { Header } from './components/Header'
import { CVForm } from './components/CVForm'
import { TemplateGallery } from './components/TemplateGallery'
import { CVPreviewAndGenerate } from './components/CVPreviewAndGenerate'
import { CTAButton } from './components/ui/CTAButton'
import { FileText, Zap, Shield, Download } from 'lucide-react'

function App() {
  const [currentStep, setCurrentStep] = useState('landing') // landing, form, templates, preview
  const [formData, setFormData] = useState({
    personalInfo: {},
    experience: [{ jobTitle: '', company: '', startDate: '', endDate: '', description: '' }],
    education: [{ degree: '', institution: '', graduationYear: '' }],
    skills: []
  })
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const features = [
    {
      icon: Zap,
      title: "Instant Generation",
      description: "Create a professional CV in under 5 minutes with our guided form process."
    },
    {
      icon: Shield,
      title: "ATS Compatible",
      description: "All templates are optimized to pass Applicant Tracking Systems automatically."
    },
    {
      icon: Download,
      title: "Professional Templates",
      description: "Choose from industry-specific templates designed by professionals."
    }
  ]

  const renderLanding = () => (
    <div className="min-h-screen bg-gradient-to-br from-bg to-slate-100">
      {/* Hero Section */}
      <div className="container pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/10 p-3 rounded-full">
              <FileText className="w-12 h-12 text-primary" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            Instantly Generate
            <span className="text-primary block">Stunning CVs</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Transform your career with professional, ATS-compatible CVs. 
            Fill out our simple form and get a polished CV ready for your dream job in minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <CTAButton
              size="lg"
              onClick={() => setCurrentStep('form')}
              className="text-lg px-8 py-4"
            >
              Create My CV
            </CTAButton>
            <CTAButton
              variant="secondary"
              size="lg"
              onClick={() => setCurrentStep('templates')}
              className="text-lg px-8 py-4"
            >
              Browse Templates
            </CTAButton>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">5 min</div>
              <div className="text-slate-600">Average completion time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">$1</div>
              <div className="text-slate-600">Per CV generation</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-slate-600">ATS compatible</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-surface py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Why Choose CVSpark?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Built for modern job seekers who need results fast
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who've successfully created stunning CVs with CVSpark
          </p>
          <CTAButton
            size="lg"
            onClick={() => setCurrentStep('form')}
            className="bg-white text-primary hover:bg-slate-100 text-lg px-8 py-4"
          >
            Start Creating Now
          </CTAButton>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (currentStep) {
      case 'landing':
        return renderLanding()
      case 'form':
        return (
          <div className="container py-12">
            <CVForm
              formData={formData}
              setFormData={setFormData}
              onNext={() => setCurrentStep('templates')}
            />
          </div>
        )
      case 'templates':
        return (
          <div className="container py-12">
            <TemplateGallery
              selectedTemplate={selectedTemplate}
              onTemplateSelect={setSelectedTemplate}
              onNext={() => setCurrentStep('preview')}
            />
          </div>
        )
      case 'preview':
        return (
          <div className="container py-12">
            <CVPreviewAndGenerate
              formData={formData}
              selectedTemplate={selectedTemplate}
              onBack={() => setCurrentStep('templates')}
            />
          </div>
        )
      default:
        return renderLanding()
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      {renderContent()}
    </div>
  )
}

export default App