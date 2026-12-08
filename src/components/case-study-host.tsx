"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { OPEN_CASE_EVENT, type OpenCaseDetail } from "@/components/case-study-trigger";
import type { Locale } from "@/lib/i18n";

// Fora do bundle inicial; é baixado no ocioso logo depois que a página carrega
const loadDialog = () => import("@/components/case-study-dialog");
const CaseStudyDialog = dynamic(loadDialog, { ssr: false });

/** Único ponto que monta o dialog. Ouve os botões dos cards. */
export function CaseStudyHost({ locale }: { locale: Locale }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [returnTo, setReturnTo] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { id, returnTo } = (e as CustomEvent<OpenCaseDetail>).detail;
      setReturnTo(returnTo);
      setActiveId(id);
    };
    window.addEventListener(OPEN_CASE_EVENT, onOpen);

    // Baixa o código do estudo de caso quando o navegador fica ocioso,
    // para o primeiro clique abrir na hora em vez de esperar a rede
    const load = () => void loadDialog();
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 2000);

    return () => {
      window.removeEventListener(OPEN_CASE_EVENT, onOpen);
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
    };
  }, []);

  if (!activeId && !returnTo) return null;

  return (
    <CaseStudyDialog
      projectId={activeId}
      locale={locale}
      onClose={() => {
        setActiveId(null);
        returnTo?.focus();
      }}
    />
  );
}
