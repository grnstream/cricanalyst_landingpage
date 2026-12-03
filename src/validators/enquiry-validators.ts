import { z } from "zod";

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
  // Deliberately permissive: visitors write numbers in many shapes, and a
  // strict pattern here would turn a lead away over a space or a bracket.
  contactNumber: z
    .string()
    .trim()
    .max(30, "Contact number is too long")
    .optional()
    .or(z.literal("")),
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
