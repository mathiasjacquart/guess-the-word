"use client";
import React, { useEffect } from "react";

type Item = { title: string; description?: string };

type Props = {
  open: boolean;
  item?: Item | null;
  onClose: () => void;
};

export default function ResultModal({ open, item, onClose }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md transform rounded-lg shadow-2xl transition-all duration-200 scale-100"
      >
        {/* Header with gradient and close icon */}
        <div className="relative bg-gradient-to-r from-primary to-primary/70 px-5 py-4">
          <h3 className="text-lg font-bold text-primary-foreground">
            {item.title}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M6 6l8 8M6 14L14 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="bg-card px-6 py-5">
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </div>
      </div>
    </div>
  );
}
