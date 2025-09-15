import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CVForm from './components/CVForm';
import TemplateGallery from './components/TemplateGallery';
import CVPreview from './components/CVPreview';
import PaymentModal from './components/PaymentModal';

function App() {
  const [currentStep, setCurrentStep] = useState('home'); // home, form, templates, preview, payment
  const [formData, setFormData] = useState({});
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleStartCV = () => {
    setCurrentStep('form');
  };

  const handleFormSubmit = (data) => {
    setFormData(data);
    setCurrentStep('templates');
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setCurrentStep('preview');
  };

  const handleProceedToPayment = () => {
    if (selectedTemplate?.isPremium) {
      setShowPaymentModal(true);
    } else {
      // Free template - generate immediately
      generateCV();
    }
  };

  const generateCV = () => {
    // CV generation logic will be handled in CVPreview component
    console.log('Generating CV with:', { formData, selectedTemplate });
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    generateCV();
  };

  const handleBackStep = () => {
    if (currentStep === 'preview') setCurrentStep('templates');
    else if (currentStep === 'templates') setCurrentStep('form');
    else if (currentStep === 'form') setCurrentStep('home');
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="pt-20">
        {currentStep === 'home' && (
          <Hero onGetStarted={handleStartCV} />
        )}
        
        {currentStep === 'form' && (
          <CVForm 
            onSubmit={handleFormSubmit}
            onBack={handleBackStep}
            initialData={formData}
          />
        )}
        
        {currentStep === 'templates' && (
          <TemplateGallery 
            onTemplateSelect={handleTemplateSelect}
            onBack={handleBackStep}
          />
        )}
        
        {currentStep === 'preview' && (
          <CVPreview 
            formData={formData}
            template={selectedTemplate}
            onBack={handleBackStep}
            onProceedToPayment={handleProceedToPayment}
          />
        )}
      </main>

      {showPaymentModal && (
        <PaymentModal
          amount="$1"
          onSuccess={handlePaymentSuccess}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
}

export default App;