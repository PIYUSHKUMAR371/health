

"use client";

import {
  useRef,
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react";

import DocumentPreview from "@/features/medical-documents/components/DocumentPreview";
import PatientAI from "./PatientAI";

import type {
  AIContextDocument,
  AIMessage,
} from "../types";

type WorkspaceLayout = "split" | "document" | "assistant";
type MobilePanel = "document" | "assistant";

interface DocumentAIWorkspaceProps {
  file: File | null;
  contextDocument?: AIContextDocument | null;
  messages?: AIMessage[];
  isProcessing?: boolean;
  error?: string | null;
  onSendMessage?: (message: string) => void;
  onOpenSource?: (sourceId: string) => void;
}

const MIN_DOCUMENT_WIDTH = 30;
const MAX_DOCUMENT_WIDTH = 70;
const DEFAULT_DOCUMENT_WIDTH = 50;
const RESIZE_STEP = 5;

export default function DocumentAIWorkspace({
  file,
  contextDocument = null,
  messages = [],
  isProcessing = false,
  error = null,
  onSendMessage,
  onOpenSource,
}: DocumentAIWorkspaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [layout, setLayout] = useState<WorkspaceLayout>("split");
  const [mobilePanel, setMobilePanel] =
    useState<MobilePanel>("document");

  const [documentWidth, setDocumentWidth] = useState(
    DEFAULT_DOCUMENT_WIDTH
  );

  const [isDragging, setIsDragging] = useState(false);

  function resizePanels(clientX: number) {
    const container = containerRef.current;

    if (!container) return;

    const bounds = container.getBoundingClientRect();

    if (bounds.width <= 0) return;

    // Account for the 12px gap between panels and
    // the 8px resize handle.
    const availableWidth = bounds.width - 20;

    const relativeX = clientX - bounds.left;

    const percentage = (relativeX / availableWidth) * 100;

    const nextWidth = Math.min(
      MAX_DOCUMENT_WIDTH,
      Math.max(MIN_DOCUMENT_WIDTH, percentage)
    );

    setDocumentWidth(nextWidth);
  }

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (event.button !== 0) return;

    event.preventDefault();

    event.currentTarget.setPointerCapture(event.pointerId);

    setIsDragging(true);

    resizePanels(event.clientX);
  }

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }

    resizePanels(event.clientX);
  }

  function handlePointerUp(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setIsDragging(false);
  }

  function handleDividerKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();

      setDocumentWidth((current) =>
        Math.max(
          MIN_DOCUMENT_WIDTH,
          current - RESIZE_STEP
        )
      );
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();

      setDocumentWidth((current) =>
        Math.min(
          MAX_DOCUMENT_WIDTH,
          current + RESIZE_STEP
        )
      );
    }

    if (event.key === "Home") {
      event.preventDefault();
      setDocumentWidth(MIN_DOCUMENT_WIDTH);
    }

    if (event.key === "End") {
      event.preventDefault();
      setDocumentWidth(MAX_DOCUMENT_WIDTH);
    }
  }

  function showDocument() {
    setLayout("document");
    setMobilePanel("document");
  }

  function showAssistant() {
    setLayout("assistant");
    setMobilePanel("assistant");
  }

  function showSplit() {
    setLayout("split");
  }

  const documentPanel = (
    <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-slate-900">
            Document viewer
          </h2>

          <p className="mt-0.5 truncate text-xs text-slate-500">
            {file?.name || "No document selected"}
          </p>
        </div>

        <button
          type="button"
          onClick={showDocument}
          className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          Expand
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-4">
        {file ? (
          <DocumentPreview file={file} />
        ) : (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <h3 className="font-semibold text-slate-800">
              No document selected
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Select a medical document from your records to
              preview it in this workspace.
            </p>
          </div>
        )}
      </div>
    </section>
  );

  const assistantPanel = (
    <section className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-800">
          AI conversation
        </p>

        <button
          type="button"
          onClick={showAssistant}
          className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
        >
          Expand
        </button>
      </div>

      <div className="min-h-0 flex-1">
        <PatientAI
          messages={messages}
          contextDocument={contextDocument}
          isProcessing={isProcessing}
          error={error}
          onSendMessage={onSendMessage}
          onOpenSource={onOpenSource}
        />
      </div>
    </section>
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-teal-700">
            DOCUMENT INTELLIGENCE
          </p>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Document AI workspace
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review a medical document alongside your AI conversation.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={showSplit}
            aria-pressed={layout === "split"}
            className={`rounded-lg px-3 py-2 text-xs font-medium ${
              layout === "split"
                ? "bg-teal-700 text-white"
                : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            Split view
          </button>

          <button
            type="button"
            onClick={showDocument}
            aria-pressed={layout === "document"}
            className={`rounded-lg px-3 py-2 text-xs font-medium ${
              layout === "document"
                ? "bg-teal-700 text-white"
                : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            Document only
          </button>

          <button
            type="button"
            onClick={showAssistant}
            aria-pressed={layout === "assistant"}
            className={`rounded-lg px-3 py-2 text-xs font-medium ${
              layout === "assistant"
                ? "bg-teal-700 text-white"
                : "border border-slate-200 bg-white text-slate-600"
            }`}
          >
            AI only
          </button>
        </div>
      </div>

      {/* Mobile workspace */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setMobilePanel("document")}
          aria-pressed={mobilePanel === "document"}
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            mobilePanel === "document"
              ? "bg-teal-700 text-white"
              : "border border-slate-200 bg-white text-slate-700"
          }`}
        >
          Document
        </button>

        <button
          type="button"
          onClick={() => setMobilePanel("assistant")}
          aria-pressed={mobilePanel === "assistant"}
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            mobilePanel === "assistant"
              ? "bg-teal-700 text-white"
              : "border border-slate-200 bg-white text-slate-700"
          }`}
        >
          AI Assistant
        </button>
      </div>

      <div className="min-h-[600px] md:hidden">
        {mobilePanel === "document"
          ? documentPanel
          : assistantPanel}
      </div>

      {/* Desktop workspace */}
      <div
        ref={containerRef}
        className="hidden h-[min(850px,85vh)] min-h-[650px] w-full gap-3 md:flex"
      >
        {layout === "document" ? (
          documentPanel
        ) : layout === "assistant" ? (
          assistantPanel
        ) : (
          <>
            <div
              className="min-h-0 min-w-0"
              style={{
                width: `calc((100% - 20px) * ${documentWidth / 100})`,
              }}
            >
              {documentPanel}
            </div>

            <div
              role="separator"
              aria-label="Resize document and AI panels"
              aria-orientation="vertical"
              aria-valuemin={MIN_DOCUMENT_WIDTH}
              aria-valuemax={MAX_DOCUMENT_WIDTH}
              aria-valuenow={Math.round(documentWidth)}
              aria-valuetext={`Document ${Math.round(documentWidth)}%, AI ${Math.round(100 - documentWidth)}%`}
              tabIndex={0}
              onKeyDown={handleDividerKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onLostPointerCapture={() => setIsDragging(false)}
              className={`group flex w-2 shrink-0 cursor-col-resize items-center justify-center rounded-full outline-none transition ${
                isDragging
                  ? "bg-teal-200"
                  : "bg-transparent hover:bg-slate-100 focus-visible:bg-teal-100"
              }`}
              style={{ touchAction: "none" }}
            >
              <span className="h-12 w-1 rounded-full bg-slate-300 transition group-hover:bg-teal-600" />
            </div>

            <div className="min-h-0 min-w-0 flex-1">
              {assistantPanel}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
