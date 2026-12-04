import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ClipboardList, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import usePricing from "@/hooks/pricing/usePricing";
import { areOnSiteServicesAvailable } from "@/constants/region";
import PricingCard from "./PricingCard";
import PricingCardSkeleton from "./PricingCardSkeleton";
import { ADDITIONAL_SERVICES_SECTION } from "@/constants/pricing-content";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

// Icons are presentation, so they stay in the frontend keyed by slug rather
// than being stored alongside the price. A service without an entry simply
// renders without an icon.
const SERVICE_ICONS: Record<string, LucideIcon> = {
  "video-feed-setup": Video,
  "on-site-match-analyst": ClipboardList,
};

type AdditionalServicesProps = {
  onEnquire: (enquiryValue: string) => void;
};

function AdditionalServices({ onEnquire }: AdditionalServicesProps) {
  // Reads the same cached query as the pricing section — TanStack Query
  // de-duplicates it, so this does not cause a second request.
  const { packages, currency, isPending, isFallback } = usePricing();
  const services = packages.additionalService;

  // These services put our staff at the ground, which we only do in Sri Lanka
  // for now, so the international site must not advertise them. Checked
  // before the loading branch so the .io site never flashes the skeletons.
  if (!areOnSiteServicesAvailable()) {
    return null;
  }

  // Nothing published and nothing loading: drop the section entirely rather
  // than leaving an empty heading on the page.
  if (!isPending && services.length === 0) {
    return null;
  }

  return (
    <motion.section
      id="additional-services"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={staggerContainer}
      className="w-full bg-[#F6F7F9] pb-24 lg:pb-36 px-4 md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-white p-8 md:p-12 lg:rounded-[3rem] lg:p-16">
        <motion.div
          variants={fadeInUp}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00B786]">
            {ADDITIONAL_SERVICES_SECTION.eyebrow}
          </span>
          <h2 className="mt-3 text-[1.75rem] font-bold leading-[1.15] tracking-tight text-black md:text-4xl">
            {ADDITIONAL_SERVICES_SECTION.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-gray-500 md:text-lg">
            {ADDITIONAL_SERVICES_SECTION.supportingText}
          </p>
        </motion.div>

        <div className="mx-auto mt-12 max-w-4xl">
          {isPending ? (
            <div className="grid gap-6 md:grid-cols-2">
              {[0, 1].map((placeholderCard) => (
                <PricingCardSkeleton key={placeholderCard} />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {services.map((servicePackage) => (
                <motion.div key={servicePackage.slug} variants={fadeInUp}>
                  <PricingCard
                    pricingPackage={servicePackage}
                    currency={currency}
                    onEnquire={onEnquire}
                    icon={SERVICE_ICONS[servicePackage.slug]}
                    isPriceAvailable={!isFallback}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-8 max-w-3xl text-center text-sm text-gray-500"
        >
          {ADDITIONAL_SERVICES_SECTION.footnote}
        </motion.p>
      </div>
    </motion.section>
  );
}

export default AdditionalServices;
