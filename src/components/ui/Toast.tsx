"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { IconCheck, IconClose, IconAlert, IconInfo } from "@/components/Icons";

export type ToastVariant = "default" | "success" | "warning" | "error" | "info";

interface ToastMessage {
  id: number;
  text: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (text: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

const VARIANT_STYLES: Record<
  ToastVariant,
  { border: string; iconBg: string; icon: React.ReactNode }
> = {
  default: {
    border: "border-gold/40",
    iconBg: "bg-gold/20 text-gold-bright",
    icon: <IconCheck className="h-3.5 w-3.5" />,
  },
  success: {
    border: "border-whatsapp-bright/45",
    iconBg: "bg-whatsapp/30 text-whatsapp-bright",
    icon: <IconCheck className="h-3.5 w-3.5" />,
  },
  warning: {
    border: "border-warning/50",
    iconBg: "bg-warning/25 text-gold-bright",
    icon: <IconAlert className="h-3.5 w-3.5" />,
  },
  error: {
    border: "border-error/55",
    iconBg: "bg-error/30 text-brand-red",
    icon: <IconAlert className="h-3.5 w-3.5" />,
  },
  info: {
    border: "border-info/50",
    iconBg: "bg-info/25 text-on-ink",
    icon: <IconInfo className="h-3.5 w-3.5" />,
  },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, variant: ToastVariant = "default") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [
        ...prev.filter((t) => t.text !== text).slice(-2),
        { id, text, variant },
      ]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-20 left-1/2 z-[80] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 md:bottom-6"
      >
        {toasts.map((toast) => {
          const style = VARIANT_STYLES[toast.variant];
          return (
            <div
              key={toast.id}
              className={`animate-scale-in pointer-events-auto flex items-center gap-2.5 rounded-sm border bg-ink px-4 py-2.5 text-sm font-medium text-on-ink shadow-lg ${style.border}`}
            >
              <span
                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] ${style.iconBg}`}
              >
                {style.icon}
              </span>
              <span className="flex-1 truncate">{toast.text}</span>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] text-on-ink-subtle transition hover:bg-white/10 hover:text-on-ink"
              >
                <IconClose className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
