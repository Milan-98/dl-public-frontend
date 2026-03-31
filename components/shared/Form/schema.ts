import { z } from "zod";

const PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "gmx.com",
  "mail.com",
  "yandex.com",
  "zoho.com",
]);

export const formSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  workEmail: z
    .email("Enter a valid work email")
    .refine((email) => {
      const domain = email.split("@")[1]?.toLowerCase() ?? "";
      return !PERSONAL_EMAIL_DOMAINS.has(domain);
    }, "Please use your work email"),
});

export type FormValues = z.infer<typeof formSchema>;
