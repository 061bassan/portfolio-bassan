"use client";

import { ArrowUpRight } from "lucide-react";
export const OPEN_CASE_EVENT = "open-case-study";

export interface OpenCaseDetail {
  id: string;
  returnTo: HTMLElement;
}

/** Botão do card. Avisa o CaseStudyHost por evento, sem precisar de contexto React na grade. */
export function CaseStudyTrigger({ id, label }: { id: string; label: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        const detail: OpenCaseDetail = { id, returnTo: e.currentTarget };
        window.dispatchEvent(new CustomEvent(OPEN_CASE_EVENT, { detail }));
      }}
      className="text-accent inline-flex items-center gap-1.5 py-2 text-sm font-medium underline-offset-4 hover:underline"
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}
