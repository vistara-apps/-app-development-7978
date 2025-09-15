import { cn } from "../utils/cn"

export function CVPreview({ formData, template, variant = "desktop" }) {
  const containerClass = cn(
    "bg-white border border-slate-200 rounded-lg overflow-hidden",
    variant === "mobile" ? "w-full max-w-sm" : "w-full max-w-2xl"
  )

  return (
    <div className={containerClass}>
      <div className="p-6 space-y-6" id="cv-preview">
        {/* Header */}
        <div className="text-center border-b border-slate-200 pb-6">
          <h1 className="text-2xl font-bold text-slate-900">
            {formData.personalInfo?.fullName || "Your Name"}
          </h1>
          <p className="text-slate-600 mt-1">
            {formData.personalInfo?.email || "your.email@example.com"}
          </p>
          <p className="text-slate-600">
            {formData.personalInfo?.phone || "Your Phone"} | {formData.personalInfo?.location || "Your Location"}
          </p>
        </div>

        {/* Professional Summary */}
        {formData.personalInfo?.summary && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-3 border-b border-slate-100 pb-1">
              Professional Summary
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {formData.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {formData.experience?.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-3 border-b border-slate-100 pb-1">
              Work Experience
            </h2>
            <div className="space-y-4">
              {formData.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                    <div>
                      <h3 className="font-medium text-slate-900">{exp.jobTitle}</h3>
                      <p className="text-slate-600">{exp.company}</p>
                    </div>
                    <div className="text-sm text-slate-500 mt-1 sm:mt-0">
                      {exp.startDate} - {exp.endDate}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {formData.education?.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-3 border-b border-slate-100 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {formData.education.map((edu, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <div>
                    <h3 className="font-medium text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-600">{edu.institution}</p>
                  </div>
                  <div className="text-sm text-slate-500 mt-1 sm:mt-0">
                    {edu.graduationYear}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {formData.skills?.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-3 border-b border-slate-100 pb-1">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-slate-100 text-slate-700 px-3 py-1 rounded-sm text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}