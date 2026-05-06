"use client";

import React from "react";
import { cn } from "../../lib/utils";

const Select = React.forwardRef(
  ({ label, options = [], className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        
        {label && (
          <label className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}

        <select
          ref={ref}
          className={cn(
            "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white",
            "focus:outline-none focus:ring-2 focus:ring-blue-500",
            "transition",
            className
          )}
          {...props}
        >
          <option value="">Select {label}</option>

          {options.map((opt, i) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

Select.displayName = "Select";

export { Select };