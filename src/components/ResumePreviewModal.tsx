import { useEffect, useRef } from 'react';
import { Download, Printer, X } from 'lucide-react';

const PDF_URL = '/Santhosh_A_Resume.pdf';
const TEXT_URL = '/Santhosh_A_Resume.txt';
const PREVIEW_URL = '/Santhosh_A_Resume_Preview.webp';

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ open, onClose }: ResumePreviewModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const controls = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        );
        if (controls.length === 0) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeys);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const openPrintView = () => {
    // Print and Save as PDF are handled by the browser's native PDF viewer.
    // This keeps the PDF high-resolution and its existing hyperlinks intact.
    const pdfWindow = window.open(PDF_URL, '_blank');
    if (pdfWindow) {
      pdfWindow.opener = null;
      pdfWindow.focus();
    } else {
      // Popup blockers may prevent a new tab; still make the PDF accessible.
      window.location.assign(PDF_URL);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/55 p-3 backdrop-blur-[3px] sm:p-5 dark:bg-slate-900/65"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        aria-describedby="resume-modal-description"
        className="flex h-[min(90vh,900px)] w-full max-w-[1050px] flex-col overflow-hidden rounded-2xl bg-white text-slate-900 shadow-[0_25px_90px_rgba(0,0,0,0.35)]"
      >
        <div className="flex shrink-0 flex-col gap-4 border-b border-slate-200 bg-[#f9fafb] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-8">
          <div className="min-w-0">
            <h2 id="resume-modal-title" className="font-display text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
              Resume — Santhosh A
            </h2>
            <p id="resume-modal-description" className="mt-1 text-xs text-slate-500 sm:text-sm">
              Print or save as PDF, or download a plain-text ATS copy.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={TEXT_URL}
              download="Santhosh_A_Resume.txt"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download .TXT
            </a>
            <button
              type="button"
              onClick={openPrintView}
              title="Open the original PDF. Use the browser PDF viewer to print or save it."
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto bg-white px-3 py-5 sm:px-7 sm:py-6" aria-label="Original resume document preview">
          <img
            src={PREVIEW_URL}
            alt="Preview of Santhosh A's original one-page PDF resume"
            className="mx-auto block h-auto w-full max-w-[900px] select-none"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
