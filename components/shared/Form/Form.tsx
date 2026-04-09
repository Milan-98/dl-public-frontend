"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { useForm, type Resolver } from "react-hook-form";
import { createFormSchema } from "./schema";
import { submitForm, type FormSubmissionPayload } from "./submit";
import { Input } from "./Input";
import { Button } from "../Button";
import type { FormFieldConfig, FormLayoutConfig, FormValues } from "./types";

type FormProps = {
  submitButtonText?: string;
  formId: string;
  layout: FormLayoutConfig;
  fields: FormFieldConfig[];
  submitHandler?: (payload: FormSubmissionPayload) => Promise<void> | void;
};

const columnClassMap = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
} as const;

const gapClassMap = {
  sm: "gap-3",
  md: "gap-4",
  lg: "gap-6",
} as const;

const colSpanClassMap = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
} as const;

export function Form({ submitButtonText, formId, layout, fields, submitHandler }: FormProps) {
  const enabledFields = useMemo(() => fields.filter((field) => field.enabled !== false), [fields]);
  const formSchema = useMemo(() => createFormSchema(enabledFields), [enabledFields]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema) as Resolver<FormValues>,
    defaultValues: enabledFields.reduce((acc, field) => {
      acc[field.name] = field.default.value;
      return acc;
    }, {} as FormValues),
  });

  const onSubmit = async (values: FormValues) => {
    const filteredValues = enabledFields.reduce((acc, field) => {
      acc[field.name] = values[field.name] ?? "";
      return acc;
    }, {} as FormValues);

    await submitForm({ formId, values: filteredValues, submitHandler });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className={["grid", columnClassMap[layout.columns], gapClassMap[layout.gap]].join(" ")}>
        {enabledFields.map((field) => (
          <div key={field.name} className={colSpanClassMap[field.ui.colSpan]}>
            <Input
              id={field.id}
              type={field.type}
              label={field.label}
              required={field.required}
              placeholder={field.placeholder}
              variant={field.ui.variant}
              size={field.ui.size}
              error={errors[field.name]?.message}
              {...register(field.name)}
            />
          </div>
        ))}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full cursor-pointer rounded-lg px-4 py-2.5 text-center text-sm font-medium text-white shadow-sm hover:opacity-90"
        style={{ backgroundColor: "var(--theme-primary)" }}
      >
        {renderPreviewMarkedText(submitButtonText ?? "Submit")}
      </Button>
    </form>
  );
}
