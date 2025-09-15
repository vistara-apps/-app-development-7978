import { useState } from "react"
import { TemplateCard } from "./ui/TemplateCard"
import { CTAButton } from "./ui/CTAButton"

const TEMPLATES = [
  {
    templateId: 'modern-1',
    name: 'Modern Professional',
    category: 'Business',
    isPremium: false,
    previewUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgdmlld0JveD0iMCAwIDIwMCAyNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjYwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNSIgZmlsbD0iIzMzNzNkYyIvPgo8cmVjdCB4PSIyMCIgeT0iNDUiIHdpZHRoPSIxMjAiIGhlaWdodD0iOCIgZmlsbD0iI2Y5ZmFmYiIvPgo8cmVjdCB4PSIyMCIgeT0iNjUiIHdpZHRoPSIxNjAiIGhlaWdodD0iMTAiIGZpbGw9IiNmMWY1ZjkiLz4KPHJJY3QgeD0iMjAiIHk9Ijg1IiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjFmNWY5Ii8+CjxyZWN0IHg9IjIwIiB5PSIxMTAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4IiBmaWxsPSIjMzM3M2RjIi8+CjxyZWN0IHg9IjIwIiB5PSIxMzAiIHdpZHRoPSIxNDAiIGhlaWdodD0iOCIgZmlsbD0iI2Y5ZmFmYiIvPgo8cmVjdCB4PSIyMCIgeT0iMTUwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmOWZhZmIiLz4KPHJJY3QgeD0iMjAiIHk9IjE3NSIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgiIGZpbGw9IiMzMzczZGMiLz4KPHJJY3QgeD0iMjAiIHk9IjE5NSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI4IiBmaWxsPSIjZjlmYWZiIi8+CjxyZWN0IHg9IjIwIiB5PSIyMjAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2IiBmaWxsPSIjZWZmNmZmIi8+CjxyZWN0IHg9IjkwIiB5PSIyMjAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2IiBmaWxsPSIjZWZmNmZmIi8+CjxyZWN0IHg9IjIwIiB5PSIyMzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2IiBmaWxsPSIjZWZmNmZmIi8+Cjwvc3ZnPgo='
  },
  {
    templateId: 'creative-1',
    name: 'Creative Designer',
    category: 'Creative',
    isPremium: true,
    previewUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgdmlld0JveD0iMCAwIDIwMCAyNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjYwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSIyNjAiIGZpbGw9IiNmOTc5MTYiLz4KPHJJY3QgeD0iNzAiIHk9IjIwIiB3aWR0aD0iMTEwIiBoZWlnaHQ9IjE1IiBmaWxsPSIjZjk3OTE2Ii8+CjxyZWN0IHg9IjcwIiB5PSI0NSIgd2lkdGg9IjkwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmOWZhZmIiLz4KPHJJY3QgeD0iNzAiIHk9IjY1IiB3aWR0aD0iMTEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjFmNWY5Ii8+CjxyZWN0IHg9IjcwIiB5PSI4NSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2YxZjVmOSIvPgo8cmVjdCB4PSI3MCIgeT0iMTEwIiB3aWR0aD0iNjAiIGhlaWdodD0iOCIgZmlsbD0iI2Y5NzkxNiIvPgo8cmVjdCB4PSI3MCIgeT0iMTMwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmOWZhZmIiLz4KPHJJY3QgeD0iNzAiIHk9IjE1MCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmOWZhZmIiLz4KPHJJY3QgeD0iMTAiIHk9IjIwIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHJ4PSIyMCIgZmlsbD0iI2ZmZiIvPgo8cmVjdCB4PSIxMCIgeT0iNzAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjEwIiB5PSI4NSIgd2lkdGg9IjMwIiBoZWlnaHQ9IjYiIGZpbGw9IiNmZmYiLz4KPHJJY3QgeD0iMTAiIHk9IjExMCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmZmYiLz4KPHJJY3QgeD0iMTAiIHk9IjEyNSIgd2lkdGg9IjMwIiBoZWlnaHQ9IjYiIGZpbGw9IiNmZmYiLz4KPC9zdmc+Cg=='
  },
  {
    templateId: 'tech-1',
    name: 'Tech Professional',
    category: 'Technology',
    isPremium: false,
    previewUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgdmlld0JveD0iMCAwIDIwMCAyNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjYwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iNDAiIGZpbGw9IiMxZTI5M2IiLz4KPHJJY3QgeD0iMjAiIHk9IjEwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjIwIiB5PSIyNSIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmZmYiLz4KPHJJY3QgeD0iMjAiIHk9IjU1IiB3aWR0aD0iODAiIGhlaWdodD0iOCIgZmlsbD0iIzFlMjkzYiIvPgo8cmVjdCB4PSIyMCIgeT0iNzUiIHdpZHRoPSIxNjAiIGhlaWdodD0iMTAiIGZpbGw9IiNmMWY1ZjkiLz4KPHJJY3QgeD0iMjAiIHk9Ijk1IiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjFmNWY5Ii8+CjxyZWN0IHg9IjIwIiB5PSIxMjAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4IiBmaWxsPSIjMWUyOTNiIi8+CjxyZWN0IHg9IjIwIiB5PSIxNDAiIHdpZHRoPSIxNDAiIGhlaWdodD0iOCIgZmlsbD0iI2Y5ZmFmYiIvPgo8cmVjdCB4PSIyMCIgeT0iMTYwIiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmOWZhZmIiLz4KPHJJY3QgeD0iMjAiIHk9IjE4NSIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgiIGZpbGw9IiMxZTI5M2IiLz4KPHJJY3QgeD0iMjAiIHk9IjIwNSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSI4IiBmaWxsPSIjZjlmYWZiIi8+CjxyZWN0IHg9IjIwIiB5PSIyMzAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI2IiBmaWxsPSIjMzMzIi8+CjxyZWN0IHg9IjcwIiB5PSIyMzAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI2IiBmaWxsPSIjMzMzIi8+CjxyZWN0IHg9IjEyMCIgeT0iMjMwIiB3aWR0aD0iNDAiIGhlaWdodD0iNiIgZmlsbD0iIzMzMyIvPgo8L3N2Zz4K'
  },
  {
    templateId: 'executive-1',
    name: 'Executive Suite',
    category: 'Executive',
    isPremium: true,
    previewUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgdmlld0JveD0iMCAwIDIwMCAyNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjYwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNSIgZmlsbD0iIzM3NDE1MSIvPgo8bGluZSB4MT0iMjAiIHkxPSI1MCIgeDI9IjE4MCIgeTI9IjUwIiBzdHJva2U9IiMzNzQxNTEiIHN0cm9rZS13aWR0aD0iMSIvPgo8cmVjdCB4PSIyMCIgeT0iNjAiIHdpZHRoPSIxMjAiIGhlaWdodD0iOCIgZmlsbD0iI2Y5ZmFmYiIvPgo8cmVjdCB4PSIyMCIgeT0iODAiIHdpZHRoPSIxNjAiIGhlaWdodD0iMTAiIGZpbGw9IiNmMWY1ZjkiLz4KPHJJY3QgeD0iMjAiIHk9IjEwMCIgd2lkdGg9IjE1MCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2YxZjVmOSIvPgo8bGluZSB4MT0iMjAiIHkxPSIxMjUiIHgyPSIxODAiIHkyPSIxMjUiIHN0cm9rZT0iIzM3NDE1MSIgc3Ryb2tlLXdpZHRoPSIxIi8+CjxyZWN0IHg9IjIwIiB5PSIxMzUiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4IiBmaWxsPSIjMzc0MTUxIi8+CjxyZWN0IHg9IjIwIiB5PSIxNTUiIHdpZHRoPSIxNDAiIGhlaWdodD0iOCIgZmlsbD0iI2Y5ZmFmYiIvPgo8cmVjdCB4PSIyMCIgeT0iMTc1IiB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmOWZhZmIiLz4KPGxpbmUgeDE9IjIwIiB5MT0iMjAwIiB4Mj0iMTgwIiB5Mj0iMjAwIiBzdHJva2U9IiMzNzQxNTEiIHN0cm9rZS13aWR0aD0iMSIvPgo8cmVjdCB4PSIyMCIgeT0iMjEwIiB3aWR0aD0iNDAiIGhlaWdodD0iNiIgZmlsbD0iIzY2NzM4NSIvPgo8cmVjdCB4PSI3MCIgeT0iMjEwIiB3aWR0aD0iNDAiIGhlaWdodD0iNiIgZmlsbD0iIzY2NzM4NSIvPgo8cmVjdCB4PSIxMjAiIHk9IjIxMCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjYiIGZpbGw9IiM2NjczODUiLz4KPC9zdmc+Cg=='
  }
]

export function TemplateGallery({ selectedTemplate, onTemplateSelect, onNext }) {
  const [filter, setFilter] = useState('All')
  
  const categories = ['All', ...new Set(TEMPLATES.map(t => t.category))]
  
  const filteredTemplates = filter === 'All' 
    ? TEMPLATES 
    : TEMPLATES.filter(t => t.category === filter)

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-display mb-4">Choose Your Template</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Select a professional template that best represents your industry and personal style.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === category
                ? 'bg-primary text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Template grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {filteredTemplates.map(template => (
          <TemplateCard
            key={template.templateId}
            template={template}
            selected={selectedTemplate?.templateId === template.templateId}
            onClick={onTemplateSelect}
          />
        ))}
      </div>

      {/* Continue button */}
      <div className="flex justify-center">
        <CTAButton
          onClick={onNext}
          disabled={!selectedTemplate}
          size="lg"
        >
          Preview & Generate CV
        </CTAButton>
      </div>
    </div>
  )
}