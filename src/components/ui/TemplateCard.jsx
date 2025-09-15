import { Check } from "lucide-react"
import { cva } from "class-variance-authority"
import { cn } from "../../utils/cn"

const cardVariants = cva(
  "border rounded-lg overflow-hidden transition-all duration-200 cursor-pointer",
  {
    variants: {
      variant: {
        selectable: "border-slate-200 hover:border-primary hover:shadow-card",
        preview: "border-slate-200",
      },
      selected: {
        true: "border-primary shadow-card ring-2 ring-primary/20",
        false: "",
      },
    },
    defaultVariants: {
      variant: "selectable",
      selected: false,
    },
  }
)

export function TemplateCard({ 
  template, 
  variant = "selectable", 
  selected = false, 
  onClick,
  className 
}) {
  return (
    <div
      className={cn(cardVariants({ variant, selected }), className)}
      onClick={() => variant === "selectable" && onClick?.(template)}
    >
      <div className="relative aspect-[3/4] bg-slate-50">
        <img
          src={template.previewUrl}
          alt={`${template.name} template preview`}
          className="w-full h-full object-cover"
        />
        {selected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
        {template.isPremium && (
          <div className="absolute top-2 left-2 bg-accent text-white text-xs px-2 py-1 rounded-sm font-medium">
            Premium
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-slate-900">{template.name}</h3>
        <p className="text-sm text-slate-600 mt-1">{template.category}</p>
      </div>
    </div>
  )
}