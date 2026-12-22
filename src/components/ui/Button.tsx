import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "quiet";
export type ButtonSize = "sm" | "md" | "lg";

interface StyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-semibold tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-[var(--ease-out-quart)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-void shadow-[0_1px_0_rgba(233,232,248,0.5)_inset,0_14px_40px_-18px_rgba(141,185,240,0.55)] hover:bg-[var(--ink-hover)] hover:shadow-[0_1px_0_rgba(233,232,248,0.6)_inset,0_18px_48px_-16px_rgba(141,185,240,0.72)]",
  outline:
    "border border-line-strong bg-tint text-ink backdrop-blur-md hover:border-line-hover hover:bg-tint-hover hover:text-primary",
  quiet:
    "border border-line bg-transparent text-ink-soft hover:border-line-hover hover:text-primary",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4.5 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonStyles({ variant = "primary", size = "md", className }: StyleOptions = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions;

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & StyleOptions;

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <a className={buttonStyles({ variant, size, className })} {...props} />;
}
