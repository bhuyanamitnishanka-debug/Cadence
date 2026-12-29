import { X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'default' | 'error';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed right-4 bottom-20 left-4 z-50 flex justify-center md:bottom-6 md:left-auto md:right-6">
      <div
        role="status"
        aria-live="polite"
        className={`animate-toast-in pointer-events-auto flex max-w-sm items-center gap-3 rounded-lg border px-4 py-2.5 text-sm ${
          toast.tone === 'error'
            ? 'border-[#f2c6c6] bg-[var(--color-crimson-soft)] text-[var(--color-crimson)]'
            : 'border-[var(--color-border-strong)] bg-[var(--color-ink)] text-white'
        }`}
      >
        <span>{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="cursor-pointer opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
