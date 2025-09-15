import { cva } from "class-variance-authority"
import { cn } from "../../utils/cn"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary/90",
        secondary: "bg-slate-200 text-slate-900 hover:bg-slate-300",
        disabled: "bg-slate-100 text-slate-400 cursor-not-allowed",
      },
      size: {
        sm: "h-9 px-3 rounded-sm",
        md: "h-10 py-2 px-4 rounded-md",
        lg: "h-11 px-8 rounded-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export function CTAButton({ 
  children, 
  variant = "primary", 
  size = "md", 
  disabled = false,
  className, 
  ...props 
}) {
  const finalVariant = disabled ? "disabled" : variant

  return (
    <button
      className={cn(buttonVariants({ variant: finalVariant, size }), className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}