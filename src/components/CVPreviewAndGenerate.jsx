import { useState } from "react"
import { CVPreview } from "./CVPreview"
import { CTAButton } from "./ui/CTAButton"
import { generatePDF } from "../utils/pdfGenerator"
import { usePaymentContext } from "../hooks/usePaymentContext"
import { Download, ArrowLeft, CreditCard } from "lucide-react"

export function CVPreviewAndGenerate({ formData, selectedTemplate, onBack }) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [isPaid, setIsPaid] = useState(false)
  const [generatedCV, setGeneratedCV] = useState(null)
  const { createSession } = usePaymentContext()

  const handlePayment = async () => {
    try {
      setIsGenerating(true)
      await createSession()
      setIsPaid(true)
      
      // Generate PDF after successful payment
      const result = await generatePDF('cv-preview', `${formData.personalInfo?.fullName || 'CV'}.pdf`)
      
      if (result.success) {
        setGeneratedCV(result)
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      console.error('Payment or generation failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = async () => {
    if (generatedCV) {
      // PDF was already generated during payment, just trigger download again
      await generatePDF('cv-preview', `${formData.personalInfo?.fullName || 'CV'}.pdf`)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-display mb-4">Preview Your CV</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Review your CV and make sure everything looks perfect before generating the final PDF.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* CV Preview */}
        <div className="lg:col-span-2">
          <div className="sticky top-8">
            <CVPreview formData={formData} template={selectedTemplate} />
          </div>
        </div>

        {/* Payment/Actions Panel */}
        <div className="space-y-6">
          <div className="bg-surface border border-slate-200 rounded-lg p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Generate Your CV</h3>
            
            {!isPaid ? (
              <>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-700">CV Generation</span>
                    <span className="font-semibold text-primary">$0.001</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-slate-600">
                    <span>Template: {selectedTemplate?.name}</span>
                    <span>{selectedTemplate?.isPremium ? 'Premium' : 'Standard'}</span>
                  </div>
                </div>
                
                <CTAButton
                  onClick={handlePayment}
                  disabled={isGenerating}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>Generating...</>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pay & Generate CV
                    </>
                  )}
                </CTAButton>
                
                <p className="text-xs text-slate-500 mt-3 text-center">
                  Secure payment powered by blockchain technology
                </p>
              </>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Download className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-medium text-slate-900 mb-2">CV Generated Successfully!</h4>
                  <p className="text-sm text-slate-600">
                    Your professional CV is ready for download.
                  </p>
                </div>
                
                <CTAButton
                  onClick={handleDownload}
                  className="w-full"
                  size="lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </CTAButton>
              </>
            )}
          </div>

          {/* Template Info */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <h4 className="font-medium text-slate-900 mb-2">Template Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Name:</span>
                <span className="text-slate-900">{selectedTemplate?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Category:</span>
                <span className="text-slate-900">{selectedTemplate?.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">ATS Compatible:</span>
                <span className="text-green-600">✓ Yes</span>
              </div>
            </div>
          </div>

          {/* Back button */}
          <CTAButton
            variant="secondary"
            onClick={onBack}
            className="w-full"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Templates
          </CTAButton>
        </div>
      </div>
    </div>
  )
}