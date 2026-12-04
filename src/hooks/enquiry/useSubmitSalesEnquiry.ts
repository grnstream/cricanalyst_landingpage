import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import EnquiryService from "@/api/services/EnquiryService";
import type { SalesEnquiryRequest } from "@/api/services/EnquiryService";
import type { ApiErrorResponse } from "@/types/axios";

function useSubmitSalesEnquiry() {
  const {
    mutate: submitSalesEnquiryApi,
    mutateAsync: submitSalesEnquiryAsync,
    isPending,
  } = useMutation<unknown, AxiosError<ApiErrorResponse>, SalesEnquiryRequest>({
    mutationFn: EnquiryService.submitSalesEnquiry,
  });

  return { submitSalesEnquiryApi, submitSalesEnquiryAsync, isPending };
}

export default useSubmitSalesEnquiry;
