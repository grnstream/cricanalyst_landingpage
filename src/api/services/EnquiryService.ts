import { post } from "../axiosClient";
import type { SalesEnquiryPayload } from "@/validators/enquiry-validators";
import type { Currency } from "@/types/pricing";

// The currency is not a form field — it is whichever the site displayed, sent
// along so sales quotes the same figures the enquirer actually saw.
export type SalesEnquiryRequest = SalesEnquiryPayload & {
  currency?: Currency;
};

class EnquiryService {
  static async submitSalesEnquiry(reqBody: SalesEnquiryRequest) {
    const response = await post({ path: "/enquiries", reqBody });
    return response;
  }
}

export default EnquiryService;
