export type FormFieldName = "firstName" | "lastName" | "workEmail";

export type FormValues = Partial<Record<FormFieldName, string>>;

export type FormLayoutConfig = {
  columns: 1 | 2;
  gap: "sm" | "md" | "lg";
};

export type FormFieldConfig = {
  name: FormFieldName;
  id: string;
  enabled?: boolean;
  label: string;
  type: "text" | "email";
  required: boolean;
  placeholder: string;
  default: {
    value: string;
  };
  ui: {
    colSpan: 1 | 2;
    variant: "outlined";
    size: "sm" | "md" | "lg";
  };
};
