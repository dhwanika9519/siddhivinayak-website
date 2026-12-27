import { useEffect } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface ModalContent {
  kicker?: string;
  title: string;
  description: string;
  image?: string;
  highlights?: string[];
  meta?: { label: string; value: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}

interface DetailModalProps {
  content: ModalContent | null;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!content) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/65 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#121212] shadow-md transition-colors hover:bg-[#1d6e6a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6e6a]"
        >
          <X className="h-4 w-4" />
        </button>

        {content.image && (
          <div className="h-52 w-full overflow-hidden bg-[#f8f8f8]">
            <img
              src={content.image}
              alt={content.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          {content.kicker && (
            <p className="mb-1.5 text-xs font-semibold tracking-[0.08em] text-[#1d6e6a]">
              {content.kicker}
            </p>
          )}
          <h3
            id="detail-modal-title"
            className="text-2xl font-bold tracking-tight text-[#121212]"
          >
            {content.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#3a3f47]">
            {content.description}
          </p>

          {content.meta && content.meta.length > 0 && (
            <div className="mt-5 grid gap-3 rounded-lg bg-[#f8f8f8] p-4 sm:grid-cols-2">
              {content.meta.map((item) => (
                <div key={item.label}>
                  <span className="block text-[11px] font-semibold tracking-wider text-[#5f6672]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#121212]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {content.highlights && content.highlights.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {content.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm text-[#2c3138]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d6e6a]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#d2d6e7]/70 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-[#d2d6e7] px-5 py-2.5 text-sm font-medium text-[#121212] transition-colors hover:bg-[#f8f8f8]"
            >
              Close
            </button>
            <a
              href={content.ctaHref ?? '#contact'}
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-md bg-[#1d6e6a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#155350]"
            >
              {content.ctaLabel ?? 'Send Inquiry'}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
