import React, { useRef } from 'react';
import { ArrowLeft, Download, Crown } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CVPreview = ({ formData, template, onBack, onProceedToPayment }) => {
  const cvRef = useRef();

  const generatePDF = async () => {
    if (!cvRef.current) return;

    try {
      const canvas = await html2canvas(cvRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${formData.fullName || 'CV'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const handleDownload = () => {
    if (template?.isPremium) {
      onProceedToPayment();
    } else {
      generatePDF();
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  const ModernTemplate = () => (
    <div ref={cvRef} className="bg-white p-8 max-w-2xl mx-auto shadow-lg" style={{ fontSize: '14px', lineHeight: '1.5' }}>
      {/* Header */}
      <div className="text-center mb-6 pb-6 border-b-2 border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{formData.fullName || 'Your Name'}</h1>
        <div className="flex flex-wrap justify-center gap-4 text-gray-600">
          {formData.email && <span>{formData.email}</span>}
          {formData.phone && <span>{formData.phone}</span>}
          {formData.location && <span>{formData.location}</span>}
          {formData.website && <span>{formData.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {formData.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">Professional Summary</h2>
          <p className="text-gray-700">{formData.summary}</p>
        </div>
      )}

      {/* Experience */}
      {formData.experience?.length > 0 && formData.experience[0].title && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">Experience</h2>
          <div className="space-y-4">
            {formData.experience.map((exp, index) => (
              exp.title && (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <div className="text-gray-700 mb-2">
                    <span className="font-medium">{exp.company}</span>
                    {exp.location && <span className="text-gray-600"> • {exp.location}</span>}
                  </div>
                  {exp.description && (
                    <div className="text-gray-700 whitespace-pre-line">{exp.description}</div>
                  )}
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {formData.education?.length > 0 && formData.education[0].degree && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">Education</h2>
          <div className="space-y-3">
            {formData.education.map((edu, index) => (
              edu.degree && (
                <div key={index}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                      <div className="text-gray-700">{edu.school}</div>
                      {edu.gpa && <div className="text-gray-600">GPA: {edu.gpa}</div>}
                    </div>
                    <span className="text-sm text-gray-600">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </span>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {formData.skills?.length > 0 && formData.skills[0] && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {formData.skills.filter(skill => skill.trim()).map((skill, index) => (
              <span key={index} className="bg-gray-100 px-3 py-1 rounded text-gray-700">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {formData.languages?.length > 0 && formData.languages[0] && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">Languages</h2>
          <div className="space-y-1">
            {formData.languages.filter(lang => lang.trim()).map((language, index) => (
              <div key={index} className="text-gray-700">{language}</div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {formData.certifications?.length > 0 && formData.certifications[0] && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">Certifications</h2>
          <div className="space-y-1">
            {formData.certifications.filter(cert => cert.trim()).map((cert, index) => (
              <div key={index} className="text-gray-700">{cert}</div>
            ))}
          </div>
        </div>
      )}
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
          Back to Templates
        </button>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Preview Your CV</h1>
          <p className="text-lg text-gray-600">
            Review your CV and download when ready
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* CV Preview */}
        <div className="lg:col-span-2">
          <div className="bg-gray-50 p-4 rounded-lg">
            <ModernTemplate />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Template info */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-16 bg-gray-100 rounded flex items-center justify-center">
                <div className="w-8 h-10 bg-white rounded shadow-sm"></div>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  {template?.name || 'Modern Professional'}
                  {template?.isPremium && <Crown className="w-4 h-4 text-accent" />}
                </h3>
                <p className="text-sm text-gray-600">{template?.description || 'Professional template'}</p>
              </div>
            </div>

            {template?.isPremium && (
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 text-accent font-medium mb-2">
                  <Crown className="w-4 h-4" />
                  Premium Template
                </div>
                <p className="text-sm text-gray-700">
                  This premium template requires a $1 payment to download.
                </p>
              </div>
            )}

            <button
              onClick={handleDownload}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              {template?.isPremium ? 'Pay & Download ($1)' : 'Download PDF'}
            </button>
          </div>

          {/* ATS Info */}
          <div className="card">
            <h3 className="font-medium text-gray-900 mb-3">✅ ATS-Compatible</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Standard fonts and formatting</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Proper section headers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Machine-readable layout</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Optimized keyword placement</span>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="card">
            <h3 className="font-medium text-gray-900 mb-3">💡 Pro Tips</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Save your CV with your name for easy identification</p>
              <p>• Use the same filename when applying to multiple positions</p>
              <p>• Keep the file size under 2MB for email applications</p>
              <p>• Always submit as PDF to preserve formatting</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVPreview;