import { z } from "zod";
import { isValidPhoneNumber } from "react-phone-number-input";

// Mirrors the required/optional split shown on the sales enquiry form: name,
// organisation and email are mandatory, the rest help sales prepare but should
// never block someone from getting in touch.
export const SalesEnquiryFormSchema = z.object({
  interestedIn: z.string().min(1, "Select what you are interested in"),
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be under 100 characters"),
  organisation: z
    .string()
    .trim()
    .min(2, "Organisation must be at least 2 characters")
    .max(150, "Organisation must be under 150 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .email("Enter a valid email address")
    .max(254, "Email address is too long"),
  // Optional, but a number that IS given must be dialable — the phone field
  // produces E.164, so this validates the same value sales would ring.
  // Matches the refinement cricanalyst_frontend uses on optional numbers.
  contactNumber: z
    .string()
    .trim()
    .refine(
      (phoneNumber) => phoneNumber === "" || isValidPhoneNumber(phoneNumber),
      "Enter a valid phone number for the selected country",
    )
    .optional()
    .or(z.literal("")),
  // Chosen from a list, so this only guards against a crafted request.
  country: z
    .string()
    .trim()
    .max(100, "Country must be under 100 characters")
    .optional()
    .or(z.literal("")),
  additionalRequirements: z
    .string()
    .trim()
    .max(2000, "Please keep this under 2000 characters")
    .optional()
    .or(z.literal("")),
});

export type SalesEnquiryPayload = z.infer<typeof SalesEnquiryFormSchema>;
