"use client";

import { useActionState } from "react";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/TextField";
import type { FormState } from "@/services/auth";

type Field = { name: string; label: string; type?: string; defaultValue?: string; required?: boolean };
type Props = { action: (state: FormState, data: FormData) => Promise<FormState>; fields: Field[]; submit: string; hidden?: Record<string, string> };

export function AccountForm({ action, fields, submit, hidden = {} }: Props) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="grid gap-4">
      {Object.entries(hidden).map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
      {fields.map((field) => <TextField key={field.name} {...field} />)}
      <p role="status">{state.message}</p>
      <Button type="submit" disabled={isPending}>{isPending ? "Please wait…" : submit}</Button>
    </form>
  );
}
