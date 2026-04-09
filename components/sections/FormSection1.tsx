import { renderPreviewMarkedText } from "@/registry/previewMarkedText";
import { Form } from "../shared/form/Form";
import { FormFieldConfig, FormLayoutConfig } from "../shared/form/types";

export type FormSection1Props = {
  title: string;
  submitButtonText?: string;
  description: string;
  formId: string;
  layout: FormLayoutConfig;
  fields: FormFieldConfig[];
};
export function FormSection1({
  title,
  submitButtonText,
  description,
  formId,
  layout,
  fields,
}: FormSection1Props) {
  return (
    <div>
      <div className="mb-6 text-lg font-medium text-[#181D27]">{renderPreviewMarkedText(title)}</div>
      <Form submitButtonText={submitButtonText ?? "Submit"} formId={formId} layout={layout} fields={fields} />
      <div className="mt-4 text-center text-sm text-[#414651]">{renderPreviewMarkedText(description)}</div>
    </div>
  );
}
