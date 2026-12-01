



"use client";

import {
  useState,
  type ReactNode,
  type PointerEvent,
  type KeyboardEvent,
} from "react";

import type { UserRole } from "./Sidebar";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MobileNavigation from "./MobileNavigation";

interface AppShellProps {
  role: UserRole;
  children: ReactNode;
}

const MIN_AI_WIDTH = 300;
const MAX_AI_WIDTH = 600;
const DEFAULT_AI_WIDTH = 360;
const RESIZE_STEP = 20;

export default function AppShell({
  role,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiWidth, setAiWidth] = useState(DEFAULT_AI_WIDTH);
  const [isResizing, setIsResizing] = useState(false);

  function resizeAI(clientX: number) {
    const nextWidth = window.innerWidth - clientX;

    setAiWidth(
      Math.min(MAX_AI_WIDTH, Math.max(MIN_AI_WIDTH, nextWidth))
    );
  }

  function handleResizeStart(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
    resizeAI(event.clientX);
  }

  function handleResizeMove(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    resizeAI(event.clientX);
  }

  function handleResizeEnd(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setIsResizing(false);
  }

  function handleResizeKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setAiWidth((width) => Math.min(MAX_AI_WIDTH, width + RESIZE_STEP));
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      setAiWidth((width) => Math.max(MIN_AI_WIDTH, width - RESIZE_STEP));
    }

    if (event.key === "Home") {
      event.preventDefault();
      setAiWidth(MIN_AI_WIDTH);
    }

    if (event.key === "End") {
      event.preventDefault();
      setAiWidth(MAX_AI_WIDTH);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f8f7] text-[#203632]">
      <Sidebar
        role={role}
        mobileMenuOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="min-h-screen lg:pl-[250px]">
        <Navbar
          role={role}
          onMenuOpen={() => setMobileMenuOpen(true)}
          aiOpen={aiOpen}
          onAiToggle={() => setAiOpen((previous) => !previous)}
        />

        <div className="flex min-h-[calc(100vh-76px)]">
          <main className="min-w-0 flex-1 px-4 py-5 pb-24 sm:p-7 sm:pb-24 lg:pb-7">
            {children}
          </main>

          {aiOpen && (
            <>
              <button
                type="button"
                aria-label="Close AI assistant panel"
                onClick={() => setAiOpen(false)}
                className="fixed inset-0 z-40 bg-black/30 lg:hidden"
              />

              <aside
                aria-label="Health AI assistant"
                className="fixed inset-y-0 right-0 z-50 flex max-w-[90vw] flex-col border-l border-[#e6ece9] bg-white shadow-xl lg:relative lg:inset-auto lg:z-auto lg:max-w-none lg:shrink-0 lg:shadow-none"
                style={{
                  width: `min(90vw, ${aiWidth}px)`,
                }}
              >
                {/* Desktop resize handle */}
                <div
                  role="separator"
                  aria-label="Resize AI assistant panel"
                  aria-orientation="vertical"
                  aria-valuemin={MIN_AI_WIDTH}
                  aria-valuemax={MAX_AI_WIDTH}
                  aria-valuenow={aiWidth}
                  aria-valuetext={`AI panel width ${aiWidth} pixels`}
                  tabIndex={0}
                  onKeyDown={handleResizeKeyDown}
                  onPointerDown={handleResizeStart}
                  onPointerMove={handleResizeMove}
                  onPointerUp={handleResizeEnd}
                  onLostPointerCapture={() => setIsResizing(false)}
                  className={`absolute -left-2 top-0 z-20 hidden h-full w-4 cursor-col-resize items-center justify-center border-l border-r border-[#dce8e1] lg:flex ${
                    isResizing
                      ? "bg-teal-100"
                      : "bg-[#f5f8f7] hover:bg-teal-50 focus-visible:bg-teal-100"
                  }`}
                  style={{ touchAction: "none" }}
                >
                  <span
                    className={`h-16 w-1 rounded-full ${
                      isResizing
                        ? "bg-teal-700"
                        : "bg-slate-400 group-hover:bg-teal-600"
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between border-b border-[#edf1ef] p-5">
                  <div>
                    <p className="text-sm font-bold text-[#29443c]">
                      Health AI
                    </p>
                    <p className="mt-1 text-[10px] text-[#8b9992]">
                      Contextual health assistant
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAiOpen(false)}
                    className="rounded-lg p-2 text-[#71817b] transition hover:bg-[#f2f7f4]"
                    aria-label="Close AI assistant"
                  >
                    ✕
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto p-5">
                  <div className="rounded-xl bg-[#f1f7f4] p-4">
                    <p className="text-xs font-semibold text-[#31594d]">
                      Your health, your context.
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-[#788c82]">
                      Health AI will help you understand your available
                      health information and navigate your healthcare
                      journey.
                    </p>
                  </div>

                  <div className="mt-5 rounded-xl border border-dashed border-[#dce8e1] p-4">
                    <p className="text-xs font-semibold text-[#31594d]">
                      AI integration is not connected yet.
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-[#82918a]">
                      This assistant will be connected after the backend,
                      data permissions and AI services are implemented.
                      It will only use information that the current user
                      is authorized to access.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#edf1ef] p-4">
                  <p className="text-[10px] leading-relaxed text-[#98a49e]">
                    AI-generated health information will require
                    appropriate source references and clinical
                    verification where necessary.
                  </p>
                </div>
              </aside>
            </>
          )}
        </div>
      </div>

      <MobileNavigation role={role} />
    </div>
  );
}
