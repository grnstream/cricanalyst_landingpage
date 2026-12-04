import { useMemo } from "react";
import { getCountries } from "react-phone-number-input";
import countryLabels from "react-phone-number-input/locale/en.json";

import SearchableSelect from "./SearchableSelect";

type CountrySelectProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  hasError?: boolean;
  disabled?: boolean;
};

// Country names come from react-phone-number-input's own locale data, so this
// field and the phone field stay on a single list rather than disagreeing.
// The stored value is the country NAME, matching how cricanalyst_frontend
// stores it (CountryDropdown passes country.name).
function useCountryOptions() {
  return useMemo(() => {
    const countryOptions = getCountries()
      .map((countryCode) => ({
        value: countryLabels[countryCode],
        label: countryLabels[countryCode],
        // Lets "LK" find Sri Lanka as well as the name itself.
        keywords: countryCode,
      }))
      .filter((option) => Boolean(option.value))
      .sort((option, otherOption) =>
        option.label.localeCompare(otherOption.label),
      );

    // Country is optional, so clearing it must stay possible.
    return [{ value: "", label: "Not specified" }, ...countryOptions];
  }, []);
}

function CountrySelect({
  id,
  value,
  onChange,
  onBlur,
  placeholder = "Select your country",
  hasError = false,
  disabled = false,
}: CountrySelectProps) {
  const countryOptions = useCountryOptions();

  return (
    <SearchableSelect
      id={id}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      options={countryOptions}
      placeholder={placeholder}
      searchPlaceholder="Search countries..."
      emptyMessage="No matching country"
      hasError={hasError}
      disabled={disabled}
    />
  );
}

export default CountrySelect;
