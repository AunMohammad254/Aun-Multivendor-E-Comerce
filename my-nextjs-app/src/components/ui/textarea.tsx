// Import React for component type definitions
import * as React from "react"

// Import the `cn` utility function for merging classnames conditionally
import { cn } from "@/lib/utils"

// Define the Textarea component that accepts standard textarea HTML props
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      // Set a data attribute for easier targeting and identification
      data-slot="textarea"
      // Merge default styles with any additional className prop passed in
      className={cn(
        // Border and input styling
        "border-input placeholder:text-muted-foreground " +
        // Focus visible states with ring effect
        "focus-visible:border-ring focus-visible:ring-ring/50 " +
        // Aria invalid states (error states) for accessibility
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 " +
        "aria-invalid:border-destructive " +
        // Dark mode background styling
        "dark:bg-input/30 " +
        // Layout and spacing
        "flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 " +
        // Typography
        "text-base " +
        // Shadow and transitions
        "shadow-xs transition-[color,box-shadow] " +
        // Outline and focus styling
        "outline-none focus-visible:ring-[3px] " +
        // Disabled state styling
        "disabled:cursor-not-allowed disabled:opacity-50 " +
        // Responsive text sizing
        "md:text-base",
        //Modified classes
        "rounded-lg border-2 active:-translate-0.5 transition-transform duration-150",
        className
      )}
      // Spread remaining props (placeholder, value, onChange, etc.)
      {...props}
    />
  )
}

// Export the Textarea component for use in other files
export { Textarea }
