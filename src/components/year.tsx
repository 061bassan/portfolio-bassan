"use client";

import { useEffect, useState } from "react";

/** Ano atual, lido no cliente após a hidratação (o prerender estático não aceita new Date()). */
export function Year({ fallback }: { fallback: number }) {
  const [year, setYear] = useState(fallback);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
