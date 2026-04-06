import { Form } from "../shared/form/Form";
import type { FormSection1Props } from "./types";

export function FormSection({
  title,
  submitButtonText,
  description,
  formId,
  layout,
  fields,
}: FormSection1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium text-[#181D27]">{title}</div>
      <Form submitButtonText={submitButtonText} formId={formId} layout={layout} fields={fields} />
      <div className="mt-4 text-center text-sm text-[#414651]">{description}</div>
    </div>
  );
}
