import { z } from "zod";
import { BRAND } from "@/data/brand";

export const EVENT_TYPES = [
  "Wedding Celebration",
  "Engagement / Proposal",
  "Haldi & Pre-Wedding",
  "Reception",
  "Birthday Celebration",
  "Bride-to-Be / Bridal Shower",
  "Baby Shower",
  "Corporate / Private Gala",
  "Live Food Counter Booking",
  "Other Celebration",
] as const;

export const SERVICE_OPTIONS = [
  "Wedding Decoration",
  "Haldi Decoration",
  "Birthday Decoration",
  "Customized Stage",
  "Pre-Wedding Decor",
  "Wedding & Birthday Shoot",
  "Engagement Decoration",
  "Bride-to-Be & Baby Shower",
  "Cold Pyro & Low Fog",
  "Foam Party & Laser Light",
  "Pyro Gun, Paper Blast & Bubbles",
  "Butterfly",
  "Live Food Counters",
  "Complete Live Events Menu",
  "Welcome Juice",
  "Grooming & Styling",
  "Muttipat",
  "Drone Shoot",
  "Photo & Videography",
] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s()-]{8,18}$/,
      "Please enter a valid contact phone or WhatsApp number."
    ),
  email: z
    .string()
    .trim()
    .refine(
      (val) => val === "" || z.string().email().safeParse(val).success,
      "Please enter a valid email address."
    )
    .optional()
    .default(""),
  eventType: z
    .string()
    .trim()
    .min(2, "Please select or specify your event type."),
  eventDate: z
    .string()
    .trim()
    .min(4, "Please choose your preferred event date."),
  eventLocation: z
    .string()
    .trim()
    .min(2, "Please specify the city or region (Karnataka / Kerala)."),
  servicesRequired: z
    .array(z.string().trim().min(1))
    .min(1, "Please select at least one service you are interested in."),
  additionalRequirements: z
    .string()
    .trim()
    .max(2000, "Additional notes must be under 2000 characters.")
    .optional()
    .default(""),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export function buildEnquiryDispatchLinks(
  data: EnquiryPayload,
  referenceId?: string
): { whatsappHref: string; mailtoHref: string } {
  const header = referenceId
    ? `Hello Tradesilo! New Event Enquiry (${referenceId})`
    : "Hello Tradesilo! New Event Enquiry";

  const summary = [
    header,
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    `Event: ${data.eventType}`,
    `Date: ${data.eventDate}`,
    `Location: ${data.eventLocation}`,
    `Services: ${data.servicesRequired.join(", ")}`,
    data.additionalRequirements ? `Notes: ${data.additionalRequirements}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const subjectPrefix = referenceId ? `[Enquiry ${referenceId}]` : "[Enquiry]";

  return {
    whatsappHref: `https://wa.me/${BRAND.phones[0].wa}?text=${encodeURIComponent(summary)}`,
    mailtoHref: `mailto:${BRAND.email}?subject=${encodeURIComponent(`${subjectPrefix} ${data.eventType} - ${data.fullName}`)}&body=${encodeURIComponent(summary)}`,
  };
}
