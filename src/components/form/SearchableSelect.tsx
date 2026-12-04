import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { Check, ChevronDown, Search } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  CONTROL_BASE_CLASSES,
  CONTROL_DEFAULT_CLASSES,
  CONTROL_ERROR_CLASSES,
} from "./form-styles";

export type SearchableSelectOption = {
  value: string;
  label: string;
  // Extra text matched by the search box but not displayed, e.g. a dial code
  // or an ISO code, so "94" or "LK" both find Sri Lanka.
  keywords?: string;
  // Rendered before the label in both the trigger and the list, e.g. a flag.
  leading?: ReactNode;
  // Right-aligned secondary text in the list, e.g. "+94".
  trailingLabel?: string;
};

type SearchableSelectProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SearchableSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  hasError?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  // Renders the trigger as a compact control showing only the leading node —
  // used by the phone field, where the country sits beside the number input.
  isCompact?: boolean;
  className?: string;
  onBlur?: () => void;
};

function matchesSearch(option: SearchableSelectOption, searchTerm: string) {
  const haystack = `${option.label} ${option.keywords ?? ""} ${option.trailingLabel ?? ""}`;
  return haystack.toLowerCase().includes(searchTerm.toLowerCase());
}

function SearchableSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchPlaceholder = "Search...",
  emptyMessage = "No results found",
  hasError = false,
  disabled = false,
  ariaLabel,
  isCompact = false,
  className,
  onBlur,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  const filteredOptions = useMemo(
    () =>
      searchTerm
        ? options.filter((option) => matchesSearch(option, searchTerm))
        : options,
    [options, searchTerm],
  );

  // Start on the selected row when opening, so the current value is the first
  // thing Enter would confirm.
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm("");
      return;
    }

    const selectedIndex = options.findIndex(
      (option) => option.value === value,
    );
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
  }, [isOpen, options, value]);

  // Typing narrows the list, so the previous active row may no longer exist.
  useEffect(() => {
    setActiveIndex(0);
  }, [searchTerm]);

  // Keep the highlighted row visible while arrowing through a long list.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const activeRow = listRef.current?.querySelector<HTMLElement>(
      `[data-option-index="${activeIndex}"]`,
    );
    activeRow?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  const selectOption = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    onBlur?.();
  };

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((currentIndex) =>
        Math.min(currentIndex + 1, filteredOptions.length - 1),
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((currentIndex) => Math.max(currentIndex - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const activeOption = filteredOptions[activeIndex];

      if (activeOption) {
        selectOption(activeOption.value);
      }
    }
  };

  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={isOpen}
          aria-label={ariaLabel}
          aria-invalid={hasError || undefined}
          disabled={disabled}
          className={cn(
            isCompact
              ? "flex items-center gap-1.5 rounded-l-xl border border-r-0 border-gray-300 bg-gray-50 px-3 py-3 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#00B786]/20 disabled:cursor-not-allowed disabled:opacity-60"
              : cn(
                  CONTROL_BASE_CLASSES,
                  "flex cursor-pointer items-center gap-2 text-left",
                  hasError ? CONTROL_ERROR_CLASSES : CONTROL_DEFAULT_CLASSES,
                ),
            className,
          )}
        >
          {selectedOption?.leading}

          {!isCompact && (
            <span
              className={cn(
                "flex-1 truncate",
                selectedOption ? "text-black" : "text-gray-400",
              )}
            >
              {selectedOption?.label ?? placeholder}
            </span>
          )}

          {isCompact && (
            <ChevronDown
              className="h-4 w-4 shrink-0 text-gray-500"
              aria-hidden="true"
            />
          )}
        </button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          // Matches the trigger's width for the full-width country field; the
          // compact phone trigger is too narrow, so it gets a readable minimum.
          className={cn(
            "z-[60] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl",
            isCompact
              ? "w-[18rem]"
              : "w-[var(--radix-popover-trigger-width)] min-w-[14rem]",
          )}
        >
          <div className="flex items-center gap-2 border-b border-gray-200 px-3">
            <Search className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            <input
              autoFocus
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full bg-transparent py-3 text-sm text-black placeholder:text-gray-400 focus:outline-none"
            />
          </div>

          <div
            ref={listRef}
            role="listbox"
            className="max-h-60 overflow-y-auto p-1"
          >
            {filteredOptions.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-gray-500">
                {emptyMessage}
              </p>
            ) : (
              filteredOptions.map((option, optionIndex) => {
                const isSelected = option.value === value;
                const isActive = optionIndex === activeIndex;

                return (
                  <button
                    key={option.value || "none"}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-option-index={optionIndex}
                    onMouseEnter={() => setActiveIndex(optionIndex)}
                    onClick={() => selectOption(option.value)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                      isActive ? "bg-gray-100" : "bg-transparent",
                      isSelected ? "font-medium text-black" : "text-gray-700",
                    )}
                  >
                    {option.leading}
                    <span className="flex-1 truncate">{option.label}</span>
                    {option.trailingLabel && (
                      <span className="shrink-0 text-xs text-gray-500">
                        {option.trailingLabel}
                      </span>
                    )}
                    {isSelected && (
                      <Check
                        className="h-4 w-4 shrink-0 text-[#00B786]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export default SearchableSelect;
