import type { ReactNode } from "react";

type FormFieldProps = {
  htmlFor: string;
  label: string;
  isRequired?: boolean;
  errorMessage?: string;
  children: ReactNode;
};

// Label, control and error message in one place, so every field on the form
// lines up and announces its error the same way.
function FormField({
  htmlFor,
  label,
  isRequired = false,
  errorMessage,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-gray-800"
      >
        {label}
        {isRequired && (
          <span className="ml-0.5 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {errorMessage && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-xs font-medium text-red-600"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default FormField;
