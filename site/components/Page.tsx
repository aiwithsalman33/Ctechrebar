import { ViewTransition } from "react";

/** Every page arrives behind the same scan line that reveals the steel on the home page */
export default function Page({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <ViewTransition enter="scan" exit="scan" default="none">
      <main id="main" className={className}>
        {children}
      </main>
    </ViewTransition>
  );
}
