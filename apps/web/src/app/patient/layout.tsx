import type { ReactNode } from "react";
import AppShell from "@/components/layout/AppShell";

interface PatientLayoutProps {
  children: ReactNode;
}

export default function PatientLayout({
  children,
}: PatientLayoutProps) {
  return (
    <AppShell role="patient">
      {children}
    </AppShell>
  );
}