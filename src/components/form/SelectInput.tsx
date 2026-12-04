import { forwardRef } from "react";
import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  CONTROL_BASE_CLASSES,
  CONTROL_DEFAULT_CLASSES,
  CONTROL_ERROR_CLASSES,
} from "./form-styles";

export type SelectInputOption = {
  value: string;
  label: string;
};

export type SelectInputGroup = {
  label: string;
  options: SelectInputOption[];
};

type SelectInputProps = SelectHTMLAttributes<HTMLSelectElement> & {
  hasError?: boolean;
  // Rendered before any group, for a standalone option such as "General enquiry".
  options?: SelectInputOption[];
  groups?: SelectInputGroup[];
};

// A native <select> rather than a custom listbox: it is keyboard- and
// screen-reader-correct for free, and on mobile it opens the platform picker,
// which is a better experience than a scrolling div on a small screen.
const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  (
    { className, hasError = false, options = [], groups = [], ...props },
    ref,
  ) => (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={hasError || undefined}
        className={cn(
          CONTROL_BASE_CLASSES,
          "cursor-pointer appearance-none pr-11",
          hasError ? CONTROL_ERROR_CLASSES : CONTROL_DEFAULT_CLASSES,
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
        {groups.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      <ChevronDown
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
        aria-hidden="true"
      />
    </div>
  ),
);

SelectInput.displayName = "SelectInput";

export default SelectInput;
