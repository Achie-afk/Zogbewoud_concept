import type React from 'react';
import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getPanelMotionConfig, getWrappedFocusIndex } from '../utils/zogebouwd';
import { Button, Label } from './ui';

interface PrivacyDialogProps {
  open: boolean;
  onClose: () => void;
  returnFocusId?: string | null;
}

export const PrivacyDialog: React.FC<PrivacyDialogProps> = ({
  open,
  onClose,
  returnFocusId = null,
}) => {
  const { privacyOverview, legalLine } = siteContent.footer;
  const prefersReduced = useReducedMotion();
  const panelMotion = getPanelMotionConfig(Boolean(prefersReduced));
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    document.body.style.overflow = '';
    onClose();
    if (returnFocusId) {
      requestAnimationFrame(() => {
        document.getElementById(returnFocusId)?.focus();
      });
    }
  }, [onClose, returnFocusId]);

  useEffect(() => {
    if (!open) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById('privacy-dialog-close')?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const currentIndex = focusables.indexOf(document.activeElement as HTMLElement);
        const nextIndex = getWrappedFocusIndex(currentIndex, focusables.length, e.shiftKey);
        if (nextIndex >= 0) {
          e.preventDefault();
          focusables[nextIndex].focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, handleClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            aria-hidden="true"
            initial={panelMotion.enabled ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: panelMotion.enabled ? 0.18 : 0 }}
            onClick={handleClose}
            className="absolute inset-0"
            style={{ backgroundColor: 'var(--backdrop-scrim)' }}
          />

          <motion.div
            ref={dialogRef}
            id="privacy-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-dialog-title"
            initial={panelMotion.enabled ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={panelMotion.enabled ? { opacity: 0, y: 8 } : { opacity: 0 }}
            transition={{ duration: panelMotion.enabled ? 0.22 : 0, ease: panelMotion.ease }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto border p-6 sm:p-8"
            style={{
              borderRadius: 'var(--radius-xl)',
              backgroundColor: 'var(--bg-base)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <Label variant="accent" size="sm">
                    {privacyOverview.statusBadge}
                  </Label>
                </div>
                <h2
                  id="privacy-dialog-title"
                  className="mt-2 text-xl sm:text-2xl font-bold tracking-tight"
                  style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                >
                  {privacyOverview.title}
                </h2>
              </div>

              <Button
                id="privacy-dialog-close"
                variant="ghost"
                size="sm"
                onClick={handleClose}
                ariaLabel="Sluit privacy-overzicht"
                className="!px-0 h-11 w-11 shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>

            <p className="zg-body mt-4" style={{ color: 'var(--ink-secondary)' }}>
              {privacyOverview.intro}
            </p>

            <dl className="mt-6 space-y-4 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
              {privacyOverview.points.map((point) => (
                <div key={point.label}>
                  <dt
                    className="text-sm font-semibold"
                    style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
                  >
                    {point.label}
                  </dt>
                  <dd className="zg-body mt-1" style={{ color: 'var(--ink-secondary)' }}>
                    {point.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div
              className="mt-6 border p-4"
              style={{
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <p
                className="text-sm font-semibold"
                style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}
              >
                {privacyOverview.pendingTitle}
              </p>
              <p className="zg-caption mt-1" style={{ color: 'var(--ink-muted)' }}>
                Huidige bedrijfsgegevens: {legalLine}
              </p>
              <ul className="mt-2.5 space-y-1.5 zg-caption" style={{ color: 'var(--ink-secondary)' }}>
                {privacyOverview.pendingItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div
              className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <a
                href={siteContent.contact.email.href}
                className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                Vragen? Mail {siteContent.contact.email.address}
              </a>

              <Button variant="primary" size="sm" onClick={handleClose}>
                Sluiten
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
