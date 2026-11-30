import { z } from "zod";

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
    .email("Please enter a valid email address."),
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
