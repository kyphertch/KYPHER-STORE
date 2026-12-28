import { useId, type ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input"> & { label: React.ReactNode; error?: string };

export function TextField({ label, error, id, ...props }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block font-semibold">{label}</label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="min-h-11 w-full rounded-md border border-slate-400 bg-white px-3 aria-invalid:border-red-700"
        {...props}
      />
      {error && <p id={`${inputId}-error`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
