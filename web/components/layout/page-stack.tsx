import * as React from "react";

// Vertical rhythm between a screen's sections: 22px on phones, 28px above.
export function PageStack({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-[22px] sm:gap-7">{children}</div>;
}
