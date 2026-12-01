import type { ReactNode } from "react";
import AppShell from "@/components/layout/AppShell";

interface FamilyLayoutProps {
  children: ReactNode;
}

export default function FamilyLayout({
  children,
}: FamilyLayoutProps) {
  return (
    <AppShell role="family">
      {children}
    </AppShell>
  );
}