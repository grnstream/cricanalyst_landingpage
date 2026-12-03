import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";
import {
  CONTROL_BASE_CLASSES,
  CONTROL_DEFAULT_CLASSES,
  CONTROL_ERROR_CLASSES,
} from "./form-styles";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

// forwardRef so react-hook-form's register() can attach its ref and focus the
// first invalid field on a failed submit.
const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, hasError = false, ...props }, ref) => (
    <input
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        CONTROL_BASE_CLASSES,
        hasError ? CONTROL_ERROR_CLASSES : CONTROL_DEFAULT_CLASSES,
        className,
      )}
      {...props}
    />
  ),
);

TextInput.displayName = "TextInput";

export default TextInput;
