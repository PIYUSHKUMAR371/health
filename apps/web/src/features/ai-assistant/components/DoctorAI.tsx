
"use client";

import { useState, type FormEvent } from "react";

import type {
  AIContextDocument,
  AIMessage,
} from "../types";

interface DoctorAIProps {
  messages?: AIMessage[];
  contextDocuments?: AIContextDocument[];
  patientContextLabel?: string | null;
  isProcessing?: boolean;
  error?: string | null;
  onSendMessage?: (message: string) => void;
  onOpenSource?: (sourceId: string) => void;
}

export default function DoctorAI({
  messages = [],
  contextDocuments = [],
  patientContextLabel = null,
  isProcessing = false,
  error = null,
  onSendMessage,
  onOpenSource,
}: DoctorAIProps) {
  const [input, setInput] = useState("");

  const isAvailable = Boolean(onSendMessage);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = input.trim();

    if (!message || !onSendMessage || isProcessing) {
      return;
    }

    onSendMessage(message);
    setInput("");
  }

  return (
    <section className="flex h-full min-h-[500px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Header */}
      <header className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M12 3v18M3 12h18M5.64 5.64l12.72 12.72M18.36 5.64 5.64 18.36"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <h2 className="font-semibold text-slate-900">
              Clinical AI Assistant
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Clinical information and workflow assistance
            </p>
          </div>

          <span
            className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
              isAvailable
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {isAvailable ? "Handler available" : "Not connected"}
          </span>
        </div>
      </header>

      {/* Patient context */}
      <div className="space-y-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Patient context
          </p>

          <p className="mt-1 text-sm font-medium text-slate-800">
            {patientContextLabel || "No patient context selected"}
          </p>
        </div>

        {contextDocuments.length > 0 ? (
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500">
              Available context documents
            </p>

            <div className="flex flex-wrap gap-2">
              {contextDocuments.map((document) => (
                <span
                  key={document.id}
                  className="max-w-full truncate rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700"
                  title={document.name}
                >
                  {document.name}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            No authorized documents have been provided to this workspace.
          </p>
        )}
      </div>

      {/* Conversation */}
      <div
        className="flex-1 space-y-5 overflow-y-auto p-5"
        aria-live="polite"
        aria-relevant="additions text"
      >
        {messages.length === 0 ? (
          <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path
                  d="M12 3v18M3 12h18"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="8.5" />
              </svg>
            </div>

            <h3 className="mt-5 font-semibold text-slate-900">
              Clinical workspace assistant
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Work with authorized clinical information, understand
              medical documents, organize relevant findings and
              prepare clinical documentation.
            </p>

            {!isAvailable && (
              <p className="mt-4 max-w-sm text-xs leading-5 text-amber-700">
                The AI service has not been connected yet. Clinical
                assistance will become available after secure
                backend integration.
              </p>
            )}
          </div>
        ) : (
          messages.map((message) => (
            <article
              key={message.id}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 ${
                  message.role === "user"
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                <p className="whitespace-pre-wrap text-sm leading-6">
                  {message.content}
                </p>

                {message.status === "failed" && (
                  <p className="mt-2 text-xs text-red-600">
                    This message could not be processed.
                  </p>
                )}

                {message.role === "assistant" &&
                  message.sources.length > 0 && (
                    <div className="mt-4 border-t border-slate-200 pt-3">
                      <p className="text-xs font-semibold text-slate-600">
                        Supporting sources
                      </p>

                      <div className="mt-2 space-y-2">
                        {message.sources.map((source) => (
                          <button
                            key={source.id}
                            type="button"
                            disabled={!onOpenSource}
                            onClick={() => onOpenSource?.(source.id)}
                            className="block text-left text-xs text-indigo-700 underline underline-offset-2 disabled:cursor-default disabled:no-underline"
                          >
                            {source.documentName}
                            {source.pageNumber
                              ? ` · Page ${source.pageNumber}`
                              : ""}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </article>
          ))
        )}

        {isProcessing && (
          <div className="flex justify-start">
            <div className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-500">
              Preparing a response...
            </div>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="mx-5 mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Clinical safety notice */}
      <div className="border-t border-slate-100 bg-amber-50/60 px-5 py-3">
        <p className="text-xs leading-5 text-amber-800">
          AI-generated clinical content is assistance for professional
          review. It does not independently establish a diagnosis,
          authorize treatment or replace clinician judgment.
        </p>
      </div>

      {/* Message composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-slate-200 bg-white p-4"
      >
        <label
          htmlFor="doctor-ai-message"
          className="sr-only"
        >
          Ask the clinical assistant
        </label>

        <div className="flex items-end gap-2">
          <textarea
            id="doctor-ai-message"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder="Ask about authorized clinical information..."
            rows={2}
            disabled={!isAvailable || isProcessing}
            className="min-h-12 flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={
              !isAvailable ||
              !input.trim() ||
              isProcessing
            }
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send message"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="m4 12 16-8-5 16-3-7-8-1Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="m12 13 4-5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <p className="mt-2 px-1 text-xs text-slate-400">
          Clinical outputs must be checked against their original
          sources before being used in patient care.
        </p>
      </form>
    </section>
  );
}
