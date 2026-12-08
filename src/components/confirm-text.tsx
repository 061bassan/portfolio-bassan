import { Fragment } from "react";

const SPLIT = /(\[(?:CONFIRMAR|CONFIRM)[^\]]*\])/g;
const IS_MARK = /^\[(?:CONFIRMAR|CONFIRM)[^\]]*\]$/;

/**
 * Renderiza texto destacando marcadores [CONFIRMAR ...] / [CONFIRM ...]
 * para ficar óbvio o que ainda precisa ser preenchido.
 */
export function ConfirmText({ text }: { text: string }) {
  const parts = text.split(SPLIT);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) =>
        IS_MARK.test(part) ? (
          <span key={i} className="confirm-mark">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
