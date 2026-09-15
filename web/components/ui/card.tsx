import * as React from "react";

import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-panel border border-ink/10 bg-surface shadow-card", className)}
    {...props}
  />
));
Card.displayName = "Card";

// A screen section: 20px padding on phones, 24px on tablets, 26/30px on desktop.
const Panel = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <section
      ref={ref}
      className={cn(
        "rounded-panel border border-ink/10 bg-surface p-5 shadow-card sm:p-6 lg:px-[30px] lg:py-[26px]",
        className,
      )}
      {...props}
    />
  ),
);
Panel.displayName = "Panel";

export { Card, Panel };
