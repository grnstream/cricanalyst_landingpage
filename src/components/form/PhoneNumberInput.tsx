import { useMemo } from "react";
import type { ComponentProps } from "react";
import PhoneInputBase, { getCountryCallingCode } from "react-phone-number-input";
import type { Country, Value } from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import countryLabels from "react-phone-number-input/locale/en.json";

import { cn } from "@/lib/utils";
import SearchableSelect from "./SearchableSelect";
import type { SearchableSelectOption } from "./SearchableSelect";
import {
  CONTROL_BASE_CLASSES,
  CONTROL_DEFAULT_CLASSES,
  CONTROL_ERROR_CLASSES,
} from "./form-styles";

// Sri Lanka first, matching the "+94" placeholder in the design. Visitors
// elsewhere change it in one click, and pasting a full international number
// switches the country automatically.
const DEFAULT_COUNTRY: Country = "LK";

function CountryFlag({ countryCode }: { countryCode?: Country }) {
  const FlagComponent = countryCode ? flags[countryCode] : undefined;

  return (
    <span className="flex h-4 w-6 shrink-0 items-center overflow-hidden rounded-[2px]">
      {FlagComponent ? (
        <FlagComponent title={countryCode ? countryLabels[countryCode] : ""} />
      ) : (
        <span className="h-full w-full bg-gray-200" />
      )}
    </span>
  );
}

type CountrySelectProps = {
  value?: Country;
  onChange: (country: Country) => void;
  options: Array<{ value?: Country; label: string }>;
  disabled?: boolean;
};

// The library supplies its own option list; this maps it onto the shared
// searchable control so the dial code is searchable too ("94" finds LK).
function PhoneCountrySelect({
  value,
  onChange,
  options,
  disabled,
}: CountrySelectProps) {
  const searchableOptions: SearchableSelectOption[] = useMemo(
    () =>
      options
        .filter((option) => Boolean(option.value))
        .map((option) => {
          const countryCode = option.value as Country;
          const callingCode = getCountryCallingCode(countryCode);

          return {
            value: countryCode,
            label: option.label,
            keywords: `${countryCode} ${callingCode}`,
            leading: <CountryFlag countryCode={countryCode} />,
            trailingLabel: `+${callingCode}`,
          };
        }),
    [options],
  );

  return (
    <SearchableSelect
      isCompact
      ariaLabel="Country calling code"
      value={value ?? ""}
      onChange={(countryCode) => onChange(countryCode as Country)}
      options={searchableOptions}
      searchPlaceholder="Search country or code..."
      emptyMessage="No matching country"
      disabled={disabled}
    />
  );
}

type PhoneNumberInputProps = Omit<
  ComponentProps<"input">,
  "onChange" | "value" | "ref"
> & {
  value?: string;
  onChange: (value: string) => void;
  hasError?: boolean;
};

// No forwardRef: the underlying library component is a class whose ref is not
// an input element, and react-hook-form's Controller drives this field through
// value/onChange rather than a ref.
function PhoneNumberInput({
  className,
  value,
  onChange,
  hasError = false,
  ...props
}: PhoneNumberInputProps) {
  return (
    <PhoneInputBase
      className="flex w-full items-stretch"
      international
      defaultCountry={DEFAULT_COUNTRY}
      countrySelectComponent={PhoneCountrySelect}
      value={(value || undefined) as Value | undefined}
      // The library hands back undefined when the field is cleared; the form
      // stores "" so an untouched optional field stays a string.
      onChange={(phoneNumber) => onChange(phoneNumber ?? "")}
      numberInputProps={{
        "aria-invalid": hasError || undefined,
        className: cn(
          CONTROL_BASE_CLASSES,
          "rounded-l-none",
          hasError ? CONTROL_ERROR_CLASSES : CONTROL_DEFAULT_CLASSES,
          className,
        ),
      }}
      {...props}
    />
  );
}

export default PhoneNumberInput;
