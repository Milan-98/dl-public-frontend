export type FormValues = {
  firstName: string;
  lastName: string;
  workEmail: string;
};

export type FormLayoutConfig = {
  columns: 1 | 2;
  gap: "sm" | "md" | "lg";
};

export type FormFieldConfig = {
  name: keyof FormValues;
  id: string;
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
