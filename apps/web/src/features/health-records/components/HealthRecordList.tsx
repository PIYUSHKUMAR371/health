

"use client";

import { useState } from "react";

import DocumentUploader from "@/features/medical-documents/components/DocumentUploader";
import DocumentList from "@/features/medical-documents/components/DocumentList";
import ExtractionReview from "@/features/medical-documents/components/ExtractionReview";

import DocumentAIWorkspace from "@/features/ai-assistant/components/DocumentAIWorkspace";

import MedicalHistory from "@/features/health-records/components/MedicalHistory";
import MedicationList from "@/features/health-records/components/MedicationList";
import AllergyList from "@/features/health-records/components/AllergyList";

import type { AIContextDocument } from "@/features/ai-assistant/types";

const recordCategories = [
  {
    title: "Medical history",
    description: "Your medical conditions, diagnoses and past procedures.",
    icon: "✚",
  },
  {
    title: "Medications",
    description: "Your current and previously recorded medications.",
    icon: "＋",
  },
  {
    title: "Allergies",
    description: "Recorded allergies and relevant reactions.",
    icon: "⚕",
  },
  {
    title: "Investigations",
    description: "Laboratory results, imaging and other tests.",
    icon: "⌕",
  },
  {
    title: "Immunizations",
    description: "Your vaccination and immunization history.",
    icon: "◇",
  },
  {
    title: "Procedures",
    description: "Surgical procedures and other medical interventions.",
    icon: "⊕",
  },
];

export default function HealthRecordList() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const contextDocument: AIContextDocument | null = selectedFile
    ? {
        id: "local-selected-document",
        name: selectedFile.name,
        mimeType: selectedFile.type,
        source: "local_document",
      }
    : null;

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section>
        <p className="text-sm font-medium text-teal-700">
          PERSONAL HEALTH
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Health records
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          A connected place for your medical history, medications,
          allergies, investigations and important health documents.
        </p>
      </section>

      {/* Record categories */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Your health information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Organised categories for your personal health records.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recordCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-200"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl text-teal-700">
                {category.icon}
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                {category.title}
              </h3>

              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                {category.description}
              </p>

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-400">
                No records available yet
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Structured health information */}
      <section className="space-y-6">
        <MedicalHistory records={[]} />

        <MedicationList medications={[]} />

        <AllergyList allergies={[]} />
      </section>

      {/* Medical document workflow */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Medical documents
          </h2>

          <p className="mt-1 text-sm leading-6 text-slate-500">
            Select a document to review it alongside the AI workspace.
            Your original local file remains on this device until an
            upload workflow is implemented.
          </p>
        </div>

        <DocumentUploader onFileSelected={setSelectedFile} />

        <DocumentAIWorkspace
          file={selectedFile}
          contextDocument={contextDocument}
        />

        <DocumentList />

        <ExtractionReview extraction={null} />
      </section>

      {/* Record provenance */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">
          Understanding your health records
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Health will keep track of where information comes from
          and whether it has been reviewed.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Patient-entered
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Information provided directly by you.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Imported or extracted
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Information obtained from documents or connected sources,
              awaiting appropriate review.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Clinician-verified
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Information reviewed and verified by an authorised clinician.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
