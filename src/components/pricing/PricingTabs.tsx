import { cn } from "@/lib/utils";
import { PRICING_SECTION, type PricingTab } from "@/constants/pricing-content";

type PricingTabsProps = {
  activeTab: PricingTab;
  onTabChange: (tab: PricingTab) => void;
};

function PricingTabs({ activeTab, onTabChange }: PricingTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Pricing options"
      className="inline-flex items-center gap-1 rounded-xl bg-gray-100 p-1"
    >
      {PRICING_SECTION.tabs.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`pricing-tab-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`pricing-panel-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B786] focus-visible:ring-offset-2",
              isActive
                ? "bg-white text-black shadow-sm"
                : "text-gray-600 hover:text-black",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default PricingTabs;
