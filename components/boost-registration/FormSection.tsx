import { Form } from "../shared/Form/Form";
import type { GetBoostRegistrationInvitation } from "@/pages/event/boost-registration/Invitation";

type FormSectionProps = GetBoostRegistrationInvitation["formSection"];

export function FormSection({ title, submitButtonText, description }: FormSectionProps) {
  return (
    <div>
      <div className="text-lg font-medium text-[#181D27]">{title}</div>
      <Form submitButtonText={submitButtonText} />
      <div className="text-center text-sm text-[#414651]">{description}</div>
    </div>
  );
}
