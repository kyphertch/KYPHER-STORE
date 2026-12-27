import type { ComponentProps } from "react";

const variants = {
  primary: "bg-electric text-white hover:bg-navy",
  secondary: "bg-navy text-white hover:bg-charcoal",
  outline: "border border-navy text-navy hover:bg-surface",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
};

export function Button({ variant = "primary", type = "button", className = "", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
