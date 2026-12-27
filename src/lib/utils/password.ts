export const passwordRules = [
  { label: "At least 8 characters", test: (value: string) => value.length >= 8 },
  { label: "A capital letter", test: (value: string) => /[A-Z]/.test(value) },
  { label: "A small letter", test: (value: string) => /[a-z]/.test(value) },
  { label: "A number", test: (value: string) => /\d/.test(value) },
];

export const isStrongPassword = (value: string) => passwordRules.every((rule) => rule.test(value));
