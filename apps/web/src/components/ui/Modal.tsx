
"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
}

const sizeClasses = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  closeOnBackdrop = true,
  showCloseButton = true,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (
          closeOnBackdrop &&
          event.target === event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "health-modal-title" : undefined}
        aria-describedby={
          description ? "health-modal-description" : undefined
        }
        className={`relative my-auto max-h-[90dvh] w-full ${sizeClasses[size]} overflow-y-auto rounded-2xl border border-[#e6ece9] bg-white shadow-2xl`}
      >
        {(title || description || showCloseButton) && (
          <div className="flex items-start justify-between gap-4 border-b border-[#edf1ef] p-5 sm:p-6">
            <div className="min-w-0">
              {title && (
                <h2
                  id="health-modal-title"
                  className="text-lg font-bold text-[#203632]"
                >
                  {title}
                </h2>
              )}

              {description && (
                <p
                  id="health-modal-description"
                  className="mt-2 text-sm leading-relaxed text-[#71817b]"
                >
                  {description}
                </p>
              )}
            </div>

            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#82918a] transition-colors hover:bg-[#f2f7f4] hover:text-[#31594d]"
              >
                ✕
              </button>
            )}
          </div>
        )}

        <div className="p-5 sm:p-6">
          {children}
        </div>
      </section>
    </div>
  );
}
