import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variantClasses =
      variant === "outline"
        ? "border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
        : variant === "ghost"
          ? "bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
          : "bg-[#0a0a0a] text-[#fffdf7] hover:bg-neutral-800";

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
          variantClasses,
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;
