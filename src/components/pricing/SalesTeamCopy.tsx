import {
  SALES_EMAIL,
  SALES_TEAM_LINK_LABEL,
  SALES_TEAM_TOKEN,
} from "@/constants/pricing-content";

const MAIL_SUBJECT = "CricAnalyst sales enquiry";

const mailtoHref = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`;

type SalesTeamCopyProps = {
  // Copy that may contain SALES_TEAM_TOKEN; rendered unchanged if it does not.
  text: string;
  className?: string;
};

/**
 * Renders a paragraph of copy, turning SALES_TEAM_TOKEN into a mailto link to
 * the sales address. Splitting on the token at render time keeps the sentence
 * one string in pricing-content.ts, so whoever edits the wording does not have
 * to think about where the markup starts and stops.
 */
function SalesTeamCopy({ text, className }: SalesTeamCopyProps) {
  const [textBeforeLink, ...textAfterLink] = text.split(SALES_TEAM_TOKEN);

  // No token in this copy: render it as plain text rather than failing, so
  // copy without a link still displays.
  if (textAfterLink.length === 0) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p className={className}>
      {textBeforeLink}
      <a
        href={mailtoHref}
        className="font-medium text-[#00B786] underline-offset-4 transition-colors hover:text-[#009e74] hover:underline focus:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#00B786] focus-visible:ring-offset-2"
      >
        {SALES_TEAM_LINK_LABEL}
      </a>
      {/* Any further occurrences keep their own text; the token is rejoined so
          a second mention never silently drops part of the sentence. */}
      {textAfterLink.join(SALES_TEAM_TOKEN)}
    </p>
  );
}

export default SalesTeamCopy;
