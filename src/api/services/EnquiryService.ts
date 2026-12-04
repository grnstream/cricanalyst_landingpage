import { post } from "../axiosClient";
import type { SalesEnquiryPayload } from "@/validators/enquiry-validators";
import type { Currency } from "@/types/pricing";

// The currency is not a form field — it is whichever the site displayed, sent
// along so sales quotes the same figures the enquirer actually saw.
export type SalesEnquiryRequest = SalesEnquiryPayload & {
  currency?: Currency;
  // Proof-of-human token from reCAPTCHA v3. Not a form field either: it is
  // minted at submit time and verified server-side before anything is stored.
  recaptchaToken?: string;
};

class EnquiryService {
  static async submitSalesEnquiry(reqBody: SalesEnquiryRequest) {
    const response = await post({ path: "/enquiries", reqBody });
    return response;
  }
}

export default EnquiryService;
