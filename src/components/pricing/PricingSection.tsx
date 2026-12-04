import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

import usePricing from "@/hooks/pricing/usePricing";
import PricingCard from "./PricingCard";
import PricingCardSkeleton from "./PricingCardSkeleton";
import PricingTabs from "./PricingTabs";
import MatchDayEstimator from "./MatchDayEstimator";
import SalesTeamCopy from "./SalesTeamCopy";
import { formatAmount } from "@/constants/currency";
import {
  PRICING_SECTION,
  PRICING_TABS,
  type PricingTab,
} from "@/constants/pricing-content";
import type { PricingPackage } from "@/types/pricing";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

type PricingSectionProps = {
  onEnquire: (enquiryValue: string) => void;
};

function PricingSection({ onEnquire }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<PricingTab>(PRICING_TABS.ANNUAL);
  const { packages, currency, isPending, isFallback } = usePricing();

  const isAnnualTab = activeTab === PRICING_TABS.ANNUAL;
  const tabContent = isAnnualTab ? PRICING_SECTION.annual : PRICING_SECTION.match;

  const visiblePackages: PricingPackage[] = isAnnualTab
    ? packages.annualPlan
    : packages.matchAccess;

  // Add-ons are priced extras that belong under the annual plans as a footnote
  // line rather than as cards of their own.
  // Suppressed along with the card prices when the figures are unconfirmed:
  // the footnote quotes an amount too.
  const addOnFootnotes = isAnnualTab && !isFallback
    ? packages.addOn.map(
        (addOn) =>
          `${addOn.name}: ${currency} ${formatAmount(addOn.price.amount)} ${addOn.price.unitLabel}.`,
      )
    : [];

  const findMatchPackage = (slug: string) =>
    packages.matchAccess.find((matchPackage) => matchPackage.slug === slug);

  return (
    <motion.section
      id="pricing"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={staggerContainer}
      className="w-full bg-[#F6F7F9] pb-24 lg:pb-36 px-4 md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-2 text-sm font-medium tracking-wide text-gray-800">
            Pricing
          </div>
          <h2 className="mt-8 max-w-3xl text-[2rem] font-bold leading-[1.15] tracking-tight text-black md:text-5xl lg:text-[3rem]">
            {PRICING_SECTION.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-[1.6] text-gray-500 md:text-xl">
            {PRICING_SECTION.supportingText}
          </p>

          <div className="mt-10">
            <PricingTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </motion.div>

        {/* Active tab's own heading and copy */}
        <motion.div
          variants={fadeInUp}
          className="mx-auto mt-14 max-w-3xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00B786]">
            {tabContent.eyebrow}
          </span>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-black md:text-3xl">
            {tabContent.heading}
          </h3>
          <SalesTeamCopy
            text={tabContent.supportingText}
            className="mt-4 text-base leading-[1.6] text-gray-500"
          />
        </motion.div>

        {/* Cards */}
        <div
          role="tabpanel"
          id={`pricing-panel-${activeTab}`}
          aria-labelledby={`pricing-tab-${activeTab}`}
          className="mt-12"
        >
          {isPending ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((placeholderCard) => (
                <PricingCardSkeleton key={placeholderCard} />
              ))}
            </div>
          ) : (
            <motion.div
              // Re-keyed per tab so switching tabs replays the entrance
              // animation instead of swapping the content in place.
              key={activeTab}
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className={
                visiblePackages.length > 2
                  ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                  : "mx-auto grid max-w-4xl gap-6 md:grid-cols-2"
              }
            >
              {visiblePackages.map((pricingPackage) => (
                <motion.div key={pricingPackage.slug} variants={fadeInUp}>
                  <PricingCard
                    pricingPackage={pricingPackage}
                    currency={currency}
                    onEnquire={onEnquire}
                    isPriceAvailable={!isFallback}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Match-day estimator, under the match tab only.
            It drives its own entrance: the section's whileInView has already
            fired (once: true) by the time a tab switch mounts this, so an
            inherited variant would leave it stuck at opacity 0. */}
        {!isAnnualTab && !isPending && !isFallback && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="mx-auto mt-6 max-w-4xl"
          >
            <MatchDayEstimator
              singleDayPackage={findMatchPackage("single-day-match")}
              multiDayPackage={findMatchPackage("multi-day-match")}
              currency={currency}
            />
          </motion.div>
        )}

        {/* Footnotes */}
        <motion.div
          variants={fadeInUp}
          className="mx-auto mt-8 flex max-w-3xl flex-col gap-1.5 text-center"
        >
          {addOnFootnotes.map((footnote) => (
            <p key={footnote} className="text-sm text-gray-500">
              {footnote}
            </p>
          ))}
          <p className="text-sm text-gray-500">{tabContent.footnote}</p>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default PricingSection;
