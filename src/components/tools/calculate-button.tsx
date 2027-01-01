import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './calculate-button.css';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'disabled'> {
  /** True from the press until the result is on the screen. */
  busy: boolean;
  /** Called when a hand or a finger comes near, so the result page is fresh when it is pressed. */
  warm?: () => void;
  busyLabel?: ReactNode;
}

/** The button that starts a calculation. It answers the press at once and fills a bar until the result opens. */
export function CalculateButton({ busy, warm, busyLabel, className, children, ...rest }: Props) {
  return (
    <button {...rest} type="submit" className={`calc-btn ${className ?? ''}`} disabled={busy} aria-busy={busy} onPointerEnter={warm} onFocus={warm}>
      {busy && busyLabel ? <span>{busyLabel}</span> : children}
      {busy && <span className="calc-bar" aria-hidden="true" />}
    </button>
  );
}
