import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-shell disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-navy text-white hover:bg-navy/90",
        ghost: "border border-ink/20 bg-transparent text-ink hover:bg-ink/4",
        chip: "border border-ink/14 bg-transparent text-ink/70 hover:bg-ink/4",
      },
      size: {
        md: "h-[42px] rounded-xl px-[18px] text-sm",
        lg: "h-[46px] rounded-[14px] px-5 text-[15px]",
        sm: "h-10 rounded-xl px-3.5 text-[13px]",
        chip: "min-h-10 rounded-full px-3.5 text-[13px] sm:min-h-[38px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

// Single-select filter pill: selected state is navy with white text.
function PillButton({
  active,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active: boolean }) {
  return (
    <Button
      variant="chip"
      size="chip"
      aria-pressed={active}
      className={cn(active && "border-navy bg-navy text-white hover:bg-navy", className)}
      {...props}
    />
  );
}

export { Button, PillButton };
