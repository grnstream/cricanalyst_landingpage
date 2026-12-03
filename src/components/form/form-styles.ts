// Shared control styling, so the input, textarea and select cannot drift apart.
// Matches the pricing cards: gray-300 borders, rounded-xl, green focus ring.
export const CONTROL_BASE_CLASSES =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-black transition-colors duration-200 placeholder:text-gray-400 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60";

export const CONTROL_DEFAULT_CLASSES =
  "border-gray-300 focus:border-[#00B786] focus:ring-[#00B786]/20";

export const CONTROL_ERROR_CLASSES =
  "border-red-400 focus:border-red-500 focus:ring-red-500/20";
