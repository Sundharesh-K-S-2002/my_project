"use client";

import React from "react";
import { cn } from "../../lib/utils";

const Input = React.forwardRef(
  ({ label, type = "text", className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        
        {label && (
          <label className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}

        <input
          ref={ref}
          type={type}
          className={cn(
            "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm",
            "focus:outline-none focus:ring-2 focus:ring-blue-500",
            "transition",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };