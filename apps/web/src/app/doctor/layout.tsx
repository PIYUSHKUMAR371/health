
import type { ReactNode } from "react";
import AppShell from "@/components/layout/AppShell";

interface DoctorLayoutProps {
  children: ReactNode;
}

export default function DoctorLayout({
  children,
}: DoctorLayoutProps) {
  return <AppShell role="doctor">{children}</AppShell>;
}
