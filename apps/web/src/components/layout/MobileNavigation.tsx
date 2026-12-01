
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UserRole } from "./Sidebar";

interface MobileNavigationProps {
  role: UserRole;
}

const navigation: Record<
  UserRole,
  { label: string; href: string; icon: string }[]
> = {
  patient: [
    { label: "Home", href: "/patient/dashboard", icon: "⌂" },
    { label: "Records", href: "/patient/records", icon: "▤" },
    { label: "Timeline", href: "/patient/timeline", icon: "◷" },
  ],
  doctor: [
    { label: "Home", href: "/doctor/dashboard", icon: "⌂" },
    { label: "Patients", href: "/doctor/patients", icon: "♧" },
    { label: "Consultations", href: "/doctor/consultations", icon: "▤" },
  ],
  family: [
    { label: "Home", href: "/family/dashboard", icon: "⌂" },
    { label: "Members", href: "/family/members", icon: "♧" },
  ],
};

export default function MobileNavigation({
  role,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const links = navigation[role];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e6ece9] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around">
        {links.map((item) => {
          const active =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-medium transition-colors ${
                active
                  ? "text-[#087e75]"
                  : "text-[#82918a] hover:text-[#31594d]"
              }`}
            >
              <span className="text-xl leading-none" aria-hidden="true">
                {item.icon}
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
