import type { Resolver } from "react-hook-form";
import {
  isEmail,
  minLength,
  type FieldErrors,
  type ValidationResult,
} from "@/common/lib/validation";

export type LoginInput = {
  email: string;
  password: string;
};

export function validateLogin(input: Partial<LoginInput>): ValidationResult<LoginInput> {
  const errors: FieldErrors<LoginInput> = {};

  if (!isEmail(input.email)) errors.email = "Enter a valid email address";
  if (!minLength(input.password, 8)) errors.password = "Password must be at least 8 characters";

  if (Object.keys(errors).length > 0) return { success: false, errors };
  return { success: true, data: { email: input.email!, password: input.password! }, errors: {} };
}

// Adapter so react-hook-form can use validateLogin directly.
export const loginResolver: Resolver<LoginInput> = (values) => {
  const result = validateLogin(values);
  if (result.success) return { values: result.data, errors: {} };

  const errors = Object.fromEntries(
    Object.entries(result.errors).map(([field, message]) => [field, { type: "validate", message }]),
  );
  return { values: {}, errors };
};
