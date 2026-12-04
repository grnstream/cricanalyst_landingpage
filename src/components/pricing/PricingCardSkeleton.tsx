// Placeholder shown while pricing loads, sized to the real card so the section
// does not jump when the data arrives.
function PricingCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
      <div className="h-6 w-24 animate-pulse rounded-full bg-gray-100" />
      <div className="mt-5 h-6 w-32 animate-pulse rounded bg-gray-100" />
      <div className="mt-6 h-4 w-12 animate-pulse rounded bg-gray-100" />
      <div className="mt-2 h-10 w-40 animate-pulse rounded bg-gray-100" />
      <div className="mt-8 border-t border-gray-200" />
      <div className="mt-6 flex flex-col gap-3.5">
        {[0, 1, 2].map((placeholderRow) => (
          <div
            key={placeholderRow}
            className="h-4 w-full animate-pulse rounded bg-gray-100"
          />
        ))}
      </div>
      <div className="mt-auto pt-8">
        <div className="h-12 w-full animate-pulse rounded-xl bg-gray-100" />
      </div>
    </div>
  );
}

export default PricingCardSkeleton;
