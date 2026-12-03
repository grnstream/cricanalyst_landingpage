import { post } from "../axiosClient";
import type { SalesEnquiryPayload } from "@/validators/enquiry-validators";

class EnquiryService {
  static async submitSalesEnquiry(reqBody: SalesEnquiryPayload) {
    const response = await post({ path: "/enquiries", reqBody });
    return response;
  }
}

export default EnquiryService;
