import { forwardRef } from "react";
import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";
import {
  CONTROL_BASE_CLASSES,
  CONTROL_DEFAULT_CLASSES,
  CONTROL_ERROR_CLASSES,
} from "./form-styles";

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  hasError?: boolean;
};

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, hasError = false, ...props }, ref) => (
    <textarea
      ref={ref}
      aria-invalid={hasError || undefined}
      className={cn(
        CONTROL_BASE_CLASSES,
        "resize-y",
        hasError ? CONTROL_ERROR_CLASSES : CONTROL_DEFAULT_CLASSES,
        className,
      )}
      {...props}
    />
  ),
);

TextArea.displayName = "TextArea";

export default TextArea;
