import { cva } from "class-variance-authority"
import { cn } from "../../utils/cn"

const inputVariants = cva(
  "w-full border border-slate-300 rounded-md px-3 py-2 text-body placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors",
  {
    variants: {
      variant: {
        text: "h-10",
        textarea: "min-h-[80px] resize-y",
        select: "h-10 cursor-pointer",
      },
    },
    defaultVariants: {
      variant: "text",
    },
  }
)

export function FormInput({ 
  label, 
  required = false, 
  variant = "text", 
  options = [], 
  placeholder = "",
  value = "",
  onChange,
  className,
  ...props 
}) {
  const inputId = `input-${label?.toLowerCase().replace(/\s+/g, '-')}`

  const renderInput = () => {
    switch (variant) {
      case "textarea":
        return (
          <textarea
            id={inputId}
            className={cn(inputVariants({ variant }), className)}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            {...props}
          />
        )
      case "select":
        return (
          <select
            id={inputId}
            className={cn(inputVariants({ variant }), className)}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            {...props}
          >
            <option value="">{placeholder || "Select an option"}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )
      default:
        return (
          <input
            id={inputId}
            type="text"
            className={cn(inputVariants({ variant }), className)}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            {...props}
          />
        )
    }
  }

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {renderInput()}
    </div>
  )
}