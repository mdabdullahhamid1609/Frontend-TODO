import React, { useEffect } from "react";
import { createPortal } from "react-dom";


export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  closeOnOverlayClick = true,
}) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  // Modal content
  const modal = (
    <div
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:px-6 pointer-events-none`}
    >
      {/* Backdrop */}
      <div
        onMouseDown={(e) => {
          // allow overlay click to close
          if (closeOnOverlayClick && e.target === e.currentTarget) onClose?.();
        }}
        className={`absolute inset-0 transition-opacity duration-200 pointer-events-auto ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Panel */}
      <div
        role="document"
        className={`pointer-events-auto transform-gpu transition-all duration-200 max-w-lg w-full rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden 
          ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-4"}`}
      >
        <div className="flex items-start justify-between p-6">
          <div className="flex-1">
            {title && <h3 className="text-lg font-medium text-slate-900">{title}</h3>}
          </div>
          <div className="ml-4 flex items-center">
            <button
              onClick={() => onClose?.()}
              aria-label="Close modal"
              className="rounded-md p-2 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-700" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-6 pb-6">
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
