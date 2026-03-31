import type { FormValues } from "./schema";

export type FormSubmissionPayload = {
  formId: string;
  data: FormValues;
};

type SubmitOptions = {
  formId: string;
  values: FormValues;
  submitHandler?: (payload: FormSubmissionPayload) => Promise<void> | void;
};

export async function submitForm({
  formId,
  values,
  submitHandler,
}: SubmitOptions) {
  const payload: FormSubmissionPayload = {
    formId,
    data: values,
  };

  if (submitHandler) {
    await submitHandler(payload);
    return;
  }

  console.log("Form submitted:", payload);
}
