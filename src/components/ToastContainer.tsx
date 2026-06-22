import React from "react";
import { Toast } from "../types";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ToastProps {
  key?: React.Key;
  toast: Toast;
  onClose: (id: string) => void;
}

function ToastItem({ toast, onClose }: ToastProps) {
  // Select color & icon based on toast type
  let bgClass = "bg-white border-emerald-500/30 text-primary-brand";
  let icon = <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />;
  let accentBar = "bg-emerald-500";

  if (toast.type === "error") {
    bgClass = "bg-white border-red-500/30 text-primary-brand";
    icon = <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />;
    accentBar = "bg-red-500";
  } else if (toast.type === "info") {
    bgClass = "bg-white border-secondary-brand/30 text-primary-brand";
    icon = <Info className="w-5 h-5 text-secondary-brand flex-shrink-0" />;
    accentBar = "bg-secondary-brand";
  }

  // Set timeout to auto-close toast in 4 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -10, transition: { duration: 0.2 } }}
      className={`relative flex items-center justify-between gap-3 px-4 py-3.5 border rounded-sm card-shadow ${bgClass} z-[9999] min-w-[300px] max-w-sm`}
      id={`toast-item-${toast.id}`}
    >
      {/* Accent strip */}
      <div className={`absolute top-0 bottom-0 left-0 w-1 ${accentBar}`} />

      <div className="flex items-center gap-3 pr-2">
        {icon}
        <p className="text-xs font-sans font-medium tracking-tight leading-relaxed">
          {toast.message}
        </p>
      </div>

      <button
        onClick={() => onClose(toast.id)}
        className="text-on-surface-variant/40 hover:text-on-surface-variant p-0.5 rounded-full hover:bg-bg-light transition-all cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
  onCloseToast: (id: string) => void;
}

export default function ToastContainer({ toasts, onCloseToast }: ToastContainerProps) {
  return (
    <div
      className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none"
      id="toast-notification-system-container"
    >
      <div className="flex flex-col gap-3 pointer-events-auto">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onClose={onCloseToast} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
