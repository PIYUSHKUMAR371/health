
"use client";

import type { UserRole } from "./Sidebar";

interface NavbarProps {
  role: UserRole;
  onMenuOpen: () => void;
  aiOpen: boolean;
  onAiToggle: () => void;
}

const roleTitles: Record<UserRole, string> = {
  patient: "Personal Health",
  doctor: "Clinical Workspace",
  family: "Family Care",
};

export default function Navbar({
  role,
  onMenuOpen,
  aiOpen,
  onAiToggle,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e6ece9] bg-white/90 px-4 backdrop-blur-xl sm:px-7">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuOpen}
          className="rounded-lg border border-[#e6ece9] px-3 py-2 text-lg text-[#29443c] hover:bg-[#f5f8f6] lg:hidden"
          aria-label="Open navigation"
          aria-controls="application-sidebar"
        >
          ☰
        </button>

        <div>
          <p className="text-sm font-semibold text-[#29443c]">
            {roleTitles[role]}
          </p>
          <p className="mt-1 text-[10px] text-[#91a09a]">
            Your connected healthcare space
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onAiToggle}
          aria-expanded={aiOpen}
          aria-label="Toggle AI Assistant"
          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
            aiOpen
              ? "border-[#b9ddd1] bg-[#eaf5f0] text-[#087e75]"
              : "border-[#e6ece9] bg-white text-[#60736b]"
          }`}
        >
          ✧ <span className="hidden sm:inline">AI Assistant</span>
        </button>

        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full bg-[#e0eee8] text-sm font-bold text-[#287765] hover:bg-[#d3e8de]"
          aria-label="Account menu"
        >
          U
        </button>
      </div>
    </header>
  );
}
