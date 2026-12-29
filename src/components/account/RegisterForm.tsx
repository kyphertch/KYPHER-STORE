"use client";

import { useState, type FormEvent } from "react";
import { startTransition, useActionState } from "react";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/TextField";
import { isStrongPassword, passwordRules } from "@/lib/utils/password";
import { signUp } from "@/services/auth";

export function RegisterForm() {
  const [state, action, isPending] = useActionState(signUp, {});
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const type = isVisible ? "text" : "password";

  // Submitting this way keeps what was typed if the server rejects it.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <TextField label="Full name" name="name" autoComplete="name" required minLength={2} />
      <TextField label="Phone number (e.g. 0712345678)" name="phone" type="tel" autoComplete="tel" required pattern="(\+255|0)[67][0-9]{8}" />
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField label="Password" name="password" type={type} autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <ul aria-label="Password rules" className="text-sm">
        {passwordRules.map((rule) => (
          <li key={rule.label} className={rule.test(password) ? "text-green-700" : "text-slate-600"}>
            {rule.test(password) ? "✓" : "○"} {rule.label}
          </li>
        ))}
      </ul>
      <TextField label="Confirm password" name="confirm" type={type} autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} error={confirm && confirm !== password ? "The passwords do not match." : undefined} />
      <label className="flex gap-2"><input type="checkbox" checked={isVisible} onChange={(e) => setIsVisible(e.target.checked)} /> Show password</label>
      <p className="text-sm">By creating an account you agree to our <a href="/terms" target="_blank" className="underline">Terms</a> and <a href="/privacy" target="_blank" className="underline">Privacy policy</a>.</p>
      <p role="status">{state.message}</p>
      <Button type="submit" disabled={isPending || !isStrongPassword(password) || password !== confirm}>{isPending ? "Please wait…" : "Create account"}</Button>
    </form>
  );
}
