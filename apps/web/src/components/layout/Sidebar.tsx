
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type UserRole = "patient" | "doctor" | "family";

interface SidebarProps {
  role: UserRole;
  mobileMenuOpen: boolean;
  onClose: () => void;
}

const navigation = {
  patient: [
    { label: "Overview", href: "/patient/dashboard", icon: "⌂" },
    { label: "Health Records", href: "/patient/records", icon: "▤" },
    { label: "Health Timeline", href: "/patient/timeline", icon: "◷" },
  ],
  doctor: [
    { label: "Overview", href: "/doctor/dashboard", icon: "⌂" },
    { label: "My Patients", href: "/doctor/patients", icon: "♧" },
    { label: "Consultations", href: "/doctor/consultations", icon: "▤" },
  ],
  family: [
    { label: "Overview", href: "/family/dashboard", icon: "⌂" },
    { label: "Family Members", href: "/family/members", icon: "♧" },
  ],
};

const roleTitles: Record<UserRole, string> = {
  patient: "Personal Health",
  doctor: "Clinical Workspace",
  family: "Family Care",
};

export default function Sidebar({
  role,
  mobileMenuOpen,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();
  const links = navigation[role];

  return (
    <>
      {mobileMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
          aria-label="Close navigation backdrop"
        />
      )}

      <aside
        id="application-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-[#e6ece9] bg-white transition-transform duration-200 lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Main navigation"
      >
        <div className="flex h-[76px] items-center justify-between border-b border-[#edf1ef] px-6">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={onClose}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#087e75] text-xl font-bold text-white">
              +
            </span>
            <span className="text-[23px] font-bold tracking-tight text-[#203632]">
              Health
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close navigation"
          >
            ✕
          </button>
        </div>

        <div className="px-5 pt-7">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#96a39e]">
            Workspace
          </p>

          <p className="mb-5 text-sm font-semibold text-[#34544b]">
            {roleTitles[role]}
          </p>

          <nav className="space-y-1">
            {links.map((item) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#eaf5f0] text-[#087e75]"
                      : "text-[#71817b] hover:bg-[#f5f8f6] hover:text-[#294a40]"
                  }`}
                >
                  <span className="w-5 text-center text-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-[#edf1ef] p-5">
          <div className="rounded-xl bg-[#f2f7f4] p-4">
            <p className="text-xs font-semibold text-[#31594d]">
              Your health, your control.
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#82918a]">
              Manage your health information and access permissions.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div
              className="grid h-9 w-9 place-items-center rounded-full bg-[#dceee6] text-sm font-bold text-[#287765]"
              aria-hidden="true"
            >
              U
            </div>

            <div>
              <p className="text-xs font-semibold text-[#203632]">
                Your account
              </p>
              <p className="mt-1 text-[10px] text-[#8b9992]">
                {roleTitles[role]}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
