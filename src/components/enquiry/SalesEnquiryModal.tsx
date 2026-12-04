import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";

import Modal from "@/components/ui/modal";
import FormField from "@/components/form/FormField";
import TextInput from "@/components/form/TextInput";
import TextArea from "@/components/form/TextArea";
import SelectInput from "@/components/form/SelectInput";
import CountrySelect from "@/components/form/CountrySelect";
import PhoneNumberInput from "@/components/form/PhoneNumberInput";

import usePricing from "@/hooks/pricing/usePricing";
import useSubmitSalesEnquiry from "@/hooks/enquiry/useSubmitSalesEnquiry";
import {
  SalesEnquiryFormSchema,
  type SalesEnquiryPayload,
} from "@/validators/enquiry-validators";
import {
  GENERAL_ENQUIRY_OPTION,
  buildEnquiryOptionGroups,
  resolveEnquiryValue,
} from "@/lib/enquiry-options";
import { PRICING_CTA_SECTION } from "@/constants/pricing-content";

const EMPTY_FORM: SalesEnquiryPayload = {
  interestedIn: GENERAL_ENQUIRY_OPTION.value,
  fullName: "",
  organisation: "",
  email: "",
  contactNumber: "",
  country: "",
  additionalRequirements: "",
};

type SalesEnquiryModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Which package's button opened the modal, pre-selected in the dropdown.
  selectedEnquiry: string | null;
};

function SalesEnquiryModal({
  open,
  onOpenChange,
  selectedEnquiry,
}: SalesEnquiryModalProps) {
  const { packages, currency } = usePricing();
  const { submitSalesEnquiryApi, isPending } = useSubmitSalesEnquiry();

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const optionGroups = buildEnquiryOptionGroups(packages);

  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<SalesEnquiryPayload>({
    defaultValues: EMPTY_FORM,
    resolver: zodResolver(SalesEnquiryFormSchema),
    mode: "onChange",
  });

  // Re-seed the form each time the modal opens, so reopening from a different
  // card pre-selects that card's package rather than keeping the last one.
  useEffect(() => {
    if (!open) {
      return;
    }

    reset({
      ...EMPTY_FORM,
      interestedIn: resolveEnquiryValue(selectedEnquiry, optionGroups),
    });
    setErrorMessage("");
    setIsSubmitted(false);
    // optionGroups is rebuilt on every render; depending on it would reset the
    // form under the visitor mid-typing. The pricing it derives from is already
    // loaded by the time the modal can be opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, selectedEnquiry, reset]);

  const onSubmit = (formValues: SalesEnquiryPayload) => {
    if (isPending) {
      return;
    }

    setErrorMessage("");

    submitSalesEnquiryApi(
      { ...formValues, currency },
      {
        onSuccess: () => setIsSubmitted(true),
        onError: (error) => {
          setErrorMessage(
            error.response?.data?.message ||
              "We could not send your enquiry just now. Please try again, or email us directly.",
          );
        },
      },
    );
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Contact CricAnalyst Sales"
      description="Tell us about your requirements. Our sales team will get in touch with you."
      hideHeader={isSubmitted}
    >
      {isSubmitted ? (
        <div className="flex flex-col items-center py-8 text-center">
          <CheckCircle2
            className="h-12 w-12 text-[#00B786]"
            aria-hidden="true"
          />
          <h3 className="mt-5 text-xl font-bold tracking-tight text-black">
            Thank you for your enquiry
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-[1.6] text-gray-500">
            Our sales team has received your details and will get in touch with
            you shortly.
          </p>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="mt-7 rounded-xl bg-[#00B786] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#009e74] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B786] focus-visible:ring-offset-2"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6">
          {errorMessage && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errorMessage}
            </div>
          )}

          <div className="flex flex-col gap-5">
            <FormField
              htmlFor="interestedIn"
              label="Interested in"
              errorMessage={errors.interestedIn?.message}
            >
              <SelectInput
                id="interestedIn"
                hasError={Boolean(errors.interestedIn)}
                options={[GENERAL_ENQUIRY_OPTION]}
                groups={optionGroups}
                {...register("interestedIn")}
              />
            </FormField>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                htmlFor="fullName"
                label="Full name"
                isRequired
                errorMessage={errors.fullName?.message}
              >
                <TextInput
                  id="fullName"
                  autoComplete="name"
                  placeholder="Your name"
                  hasError={Boolean(errors.fullName)}
                  {...register("fullName")}
                />
              </FormField>

              <FormField
                htmlFor="organisation"
                label="Organisation"
                isRequired
                errorMessage={errors.organisation?.message}
              >
                <TextInput
                  id="organisation"
                  autoComplete="organization"
                  placeholder="School, club or organisation"
                  hasError={Boolean(errors.organisation)}
                  {...register("organisation")}
                />
              </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                htmlFor="email"
                label="Email address"
                isRequired
                errorMessage={errors.email?.message}
              >
                <TextInput
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email"
                  hasError={Boolean(errors.email)}
                  {...register("email")}
                />
              </FormField>

              <FormField
                htmlFor="contactNumber"
                label="Contact number"
                errorMessage={errors.contactNumber?.message}
              >
                <Controller
                  control={control}
                  name="contactNumber"
                  render={({ field }) => (
                    <PhoneNumberInput
                      id="contactNumber"
                      autoComplete="tel"
                      placeholder="Your contact number"
                      hasError={Boolean(errors.contactNumber)}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                    />
                  )}
                />
              </FormField>
            </div>

            <FormField
              htmlFor="country"
              label="Country"
              errorMessage={errors.country?.message}
            >
              <Controller
                control={control}
                name="country"
                render={({ field }) => (
                  <CountrySelect
                    id="country"
                    placeholder="Select your country"
                    hasError={Boolean(errors.country)}
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                )}
              />
            </FormField>

            <FormField
              htmlFor="additionalRequirements"
              label="Additional requirements"
              errorMessage={errors.additionalRequirements?.message}
            >
              <TextArea
                id="additionalRequirements"
                rows={4}
                placeholder="Tell us about your team, match schedules or specific requirements."
                hasError={Boolean(errors.additionalRequirements)}
                {...register("additionalRequirements")}
              />
            </FormField>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a0a0a] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1f1f1f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B786] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Sending..." : "Submit Sales Enquiry"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>

          <p className="mt-3 text-center text-sm text-gray-500">
            Alternatively, directly contact{" "}
            <a
              href={`mailto:${PRICING_CTA_SECTION.salesEmail}`}
              className="font-medium text-[#00B786] underline-offset-4 hover:underline"
            >
              {PRICING_CTA_SECTION.salesEmail}
            </a>
            .
          </p>
        </form>
      )}
    </Modal>
  );
}

export default SalesEnquiryModal;
