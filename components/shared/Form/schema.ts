import { z } from "zod";
import type { FormFieldConfig, FormValues } from "./types";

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

const EMAIL_FORMAT_SCHEMA = z.string().email("Enter a valid work email");

function isWorkEmail(email: string) {
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  return !PERSONAL_EMAIL_DOMAINS.has(domain);
}

function getFieldSchema(field: FormFieldConfig) {
  const base = z.string().trim();
  const required = field.required ? base.min(1, `${field.label} is required`) : base;

  if (field.type !== "email") {
    return required;
  }

  return required
    .refine((value) => !value || EMAIL_FORMAT_SCHEMA.safeParse(value).success, "Enter a valid work email")
    .refine((value) => !value || isWorkEmail(value), "Please use your work email");
}

export function createFormSchema(fields: FormFieldConfig[]) {
  const shape = {} as Record<keyof FormValues, z.ZodTypeAny>;
  fields.forEach((field) => {
    if (field.enabled === false) {
      return;
    }
    shape[field.name] = getFieldSchema(field);
  });

  return z.object(shape);
}
