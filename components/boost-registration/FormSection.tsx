import { Form } from "../shared/Form/Form";

export function FormSection() {
  return (
    <div>
      <div className="text-lg font-medium text-[#181D27]">
      Reserve your seat
      </div>
      <Form submitButtonText="Reserve your seat" />
      <div className="text-sm text-[#414651] text-center">
        Please fill in the form below to reserve your seat at the event.
      </div>
    </div>
  );
}
