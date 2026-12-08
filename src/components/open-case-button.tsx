"use client";

import { OPEN_CASE_EVENT, type OpenCaseDetail } from "@/components/case-study-trigger";

/** Botão genérico que abre um estudo de caso (o CaseStudyHost ouve o evento). */
export function OpenCaseButton({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={(e) => {
        const detail: OpenCaseDetail = { id, returnTo: e.currentTarget };
        window.dispatchEvent(new CustomEvent(OPEN_CASE_EVENT, { detail }));
      }}
    >
      {children}
    </button>
  );
}
