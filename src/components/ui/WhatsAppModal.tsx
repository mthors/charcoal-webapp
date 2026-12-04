"use client";

import React, { useEffect } from "react";
import { siteConfig } from "@/config/site";

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isConfigured = Boolean(siteConfig.contact.whatsappNumber);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg p-6 sm:p-8 bg-[#161E15] border border-[rgba(235,224,198,0.2)] rounded-xl shadow-2xl text-[#F2EEE5]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#B8B0A0] hover:text-[#F2EEE5] hover:bg-white/5 rounded-lg transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#D6AD4D]/12 border border-[#D6AD4D]/35 flex items-center justify-center text-[#D6AD4D]">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.96.57 3.87 1.66 5.51L2 22l4.74-1.73c1.58.96 3.4 1.48 5.3 1.48 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm5.79 14.13c-.24.68-1.39 1.3-1.92 1.38-.49.07-1.12.1-3.23-.77-2.69-1.12-4.43-3.87-4.57-4.05-.13-.19-1.1-1.47-1.1-2.8 0-1.33.69-1.98.94-2.25.25-.26.54-.33.72-.33.18 0 .36 0 .52.01.17.01.39-.06.61.47.23.54.78 1.91.85 2.05.07.15.11.32.02.51-.1.19-.15.3-.3.47-.15.18-.32.4-.46.54-.15.15-.31.31-.13.62.18.31.79 1.3 1.69 2.1 1.16 1.03 2.14 1.35 2.45 1.5.31.15.49.13.67-.08.19-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.11 1.84.87 2.15 1.03.32.15.53.23.61.36.08.13.08.76-.16 1.44z" />
            </svg>
          </div>
          <div>
            <h3 id="wa-modal-title" className="text-lg font-semibold text-[#F2EEE5]">
              WhatsApp Direct Consultation
            </h3>
            <p className="text-xs text-[#B8B0A0]">Export &amp; OEM Sourcing Desk</p>
          </div>
        </div>

        {isConfigured ? (
          <div>
            <p className="text-sm text-[#A7A79A] mb-6 leading-relaxed">
              Connect directly with our export team to discuss product specifications, custom briquette shapes, container load estimates, and private label requirements.
            </p>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                siteConfig.contact.defaultMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#D6AD4D] text-[#0A0C09] font-semibold text-sm hover:bg-[#E4C472] transition-colors cursor-pointer"
            >
              <span>Open WhatsApp Conversation</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        ) : (
          <div>
            <div className="p-4 rounded-lg bg-[#1E281C] border border-[rgba(235,224,198,0.14)] mb-5 text-sm">
              <span className="inline-block px-2 py-0.5 mb-2 text-xs font-semibold rounded bg-[#D6AD4D]/20 text-[#D6AD4D] uppercase tracking-wider">
                Pending Owner Verification
              </span>
              <p className="text-[#B8B0A0] text-xs leading-relaxed">
                The official WhatsApp business number has not yet been registered in <code className="text-[#D6AD4D]">siteConfig.contact.whatsappNumber</code>.
              </p>
              <p className="text-[#B8B0A0] text-xs mt-2">
                Once supplied by the owner in international digits-only format, clicking this consultation trigger will automatically initiate a direct buyer conversation on WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 px-5 rounded-lg border border-[rgba(235,224,198,0.22)] text-[#F2EEE5] hover:bg-white/5 transition-colors text-sm font-medium cursor-pointer"
            >
              Understood, Close Preview
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
