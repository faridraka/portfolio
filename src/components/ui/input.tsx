import * as React from "react"

import { cn } from "../../libs/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "h-8 bg-transparent border-b-2 p-0 m-0 border-secondary focus:outline-none md:text-xl text-lg text-secondary font-UrbanistThin font-normal w-full",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
)
Input.displayName = "Input"

export { Input }
