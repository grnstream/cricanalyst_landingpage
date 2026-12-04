import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Mail } from "lucide-react";

import {
  GENERAL_ENQUIRY_VALUE,
  PRICING_CTA_SECTION,
} from "@/constants/pricing-content";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

type PricingCtaProps = {
  onEnquire: (enquiryValue: string) => void;
  // Which package the visitor last showed interest in, so the fallback mailto
  // names it instead of arriving blank.
  selectedEnquiry?: string | null;
};

// Turns an enquiry value ("professional-plan") into readable subject text
// ("Professional Plan").
function buildMailSubject(selectedEnquiry?: string | null): string {
  if (!selectedEnquiry || selectedEnquiry === GENERAL_ENQUIRY_VALUE) {
    return "CricAnalyst sales enquiry";
  }

  const readableName = selectedEnquiry
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return `CricAnalyst enquiry: ${readableName}`;
}

function PricingCta({ onEnquire, selectedEnquiry }: PricingCtaProps) {
  const mailtoHref = `mailto:${PRICING_CTA_SECTION.salesEmail}?subject=${encodeURIComponent(buildMailSubject(selectedEnquiry))}`;

  return (
    <motion.section
      id="contact-sales"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className="w-full bg-[#F6F7F9] pb-24 lg:pb-36 px-4 md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px] rounded-[2rem] bg-[#0a1a24] p-10 md:p-16 lg:rounded-[3rem] lg:p-20">
        <motion.div
          variants={fadeInUp}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00B786]">
            {PRICING_CTA_SECTION.eyebrow}
          </span>

          <h2 className="mt-4 text-[1.75rem] font-bold leading-[1.15] tracking-tight text-white md:text-4xl lg:text-[2.75rem]">
            {PRICING_CTA_SECTION.heading}
          </h2>

          <p className="mt-5 text-base leading-[1.6] text-gray-300 md:text-lg">
            {PRICING_CTA_SECTION.supportingText}
          </p>

          <button
            type="button"
            onClick={() => onEnquire(GENERAL_ENQUIRY_VALUE)}
            className="mt-9 inline-flex items-center gap-2.5 rounded-xl bg-[#00B786] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#009e74] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B786] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1a24]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {PRICING_CTA_SECTION.buttonLabel}
          </button>

          {/* A plain mailto stays available for anyone who would rather not use
              the form — and keeps the section useful if the form ever fails. */}
          <a
            href={mailtoHref}
            className="mt-6 text-sm font-medium text-[#00B786] underline-offset-4 transition-colors hover:text-[#2fd3a5] hover:underline"
          >
            {PRICING_CTA_SECTION.salesEmail}
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default PricingCta;
