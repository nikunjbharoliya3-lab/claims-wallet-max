import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const labelVariants = cva(
    "text-gray-900 dark:text-gray-100",
    {
        variants: {
            variant: {
                default: "text-base",
                heading: "font-bold tracking-tight",
                subheading: "text-gray-600 dark:text-gray-400",
                caption: "text-sm text-gray-500 dark:text-gray-500",
                label: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            },
            size: {
                default: "",
                sm: "text-sm",
                lg: "text-lg",
                xl: "text-xl",
                "2xl": "text-2xl",
                "3xl": "text-3xl",
                "4xl": "text-4xl",
                "5xl": "text-5xl",
            },
            weight: {
                default: "font-normal",
                medium: "font-medium",
                semibold: "font-semibold",
                bold: "font-bold",
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default",
            weight: "default",
        },
    }
)

export interface LabelProps
    extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof labelVariants> {
    as?: React.ElementType
}

const Label = React.forwardRef<HTMLElement, LabelProps>(
    ({ className, variant, size, weight, as: Component = "span", ...props }, ref) => {
        return (
            <Component
                className={cn(labelVariants({ variant, size, weight, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Label.displayName = "Label"

export { Label, labelVariants }
