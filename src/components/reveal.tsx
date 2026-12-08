import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children?: ReactNode;
  className?: string;
  /** Atraso em segundos, útil para escalonar itens de uma lista. */
  delay?: number;
}

/**
 * Entra em cena ao aparecer na viewport. Sem JS de React: um script inline no layout
 * instala o IntersectionObserver antes da hidratação, então o conteúdo aparece
 * assim que o HTML chega. Transição curta (250 ms) e só abaixo da dobra.
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const style = delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <div className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}
