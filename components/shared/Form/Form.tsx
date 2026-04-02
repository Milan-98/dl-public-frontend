"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { createFormSchema } from "./schema";
import { submitForm, type FormSubmissionPayload } from "./submit";
import { FormInput } from "./FormInput";
import type { FormFieldConfig, FormLayoutConfig, FormValues } from "./types";

type FormProps = {
  submitButtonText: string;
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
  const formSchema = useMemo(() => createFormSchema(fields), [fields]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema) as Resolver<FormValues>,
    defaultValues: fields.reduce((acc, field) => {
      acc[field.name] = field.default.value;
      return acc;
    }, {} as FormValues),
  });

  const onSubmit = async (values: FormValues) => {
    await submitForm({ formId, values, submitHandler });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className={["grid", columnClassMap[layout.columns], gapClassMap[layout.gap]].join(" ")}>
        {fields.map((field) => (
          <div key={field.name} className={colSpanClassMap[field.ui.colSpan]}>
            <FormInput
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg px-4 py-2.5 text-center text-sm font-medium text-white shadow-sm transition duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        style={{ backgroundColor: "var(--theme-primary)" }}
      >
        {submitButtonText}
      </button>
    </form>
  );
}
