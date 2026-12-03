import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import EnquiryService from "@/api/services/EnquiryService";
import type { ApiErrorResponse } from "@/types/axios";
import type { SalesEnquiryPayload } from "@/validators/enquiry-validators";

function useSubmitSalesEnquiry() {
  const {
    mutate: submitSalesEnquiryApi,
    mutateAsync: submitSalesEnquiryAsync,
    isPending,
  } = useMutation<unknown, AxiosError<ApiErrorResponse>, SalesEnquiryPayload>({
    mutationFn: EnquiryService.submitSalesEnquiry,
  });

  return { submitSalesEnquiryApi, submitSalesEnquiryAsync, isPending };
}

export default useSubmitSalesEnquiry;
