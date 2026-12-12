import type { ReactNode } from 'react';
import './Fact.css';

interface FactProps {
  label: string;
  children: ReactNode;
}

/** One "Label: value" line of a description list. */
export default function Fact({ label, children }: FactProps) {
  return (
    <div>
      <dt className="fact__label">{label}:</dt> <dd className="fact__value">{children}</dd>
    </div>
  );
}
