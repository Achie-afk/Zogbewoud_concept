import type React from 'react';
import { Reveal } from '../InteractiveElements';
import { Label } from './Label';

export interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  title,
  subtitle,
  eyebrow,
  className = 'max-w-2xl',
}) => {
  return (
    <Reveal>
      <div className={className}>
        {eyebrow && (
          <Label as="p" variant="eyebrow" className="mb-3">
            {eyebrow}
          </Label>
        )}
        <h2 id={id} style={{ color: 'var(--ink)' }}>
          {title}
        </h2>
        {subtitle && <p className="zg-lead mt-4">{subtitle}</p>}
      </div>
    </Reveal>
  );
};
