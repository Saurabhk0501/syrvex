
"use client";

import { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";

  const message = encodeURIComponent(
    "Hello SYRVEX Technologies! I would like to discuss a new project."
  );

  const whatsappUrl =
    `https://wa.me/${phoneNumber}?text=${message}`;

  if (!/^[1-9]\d{6,14}$/.test(phoneNumber)) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-4">

      {isOpen && (
        <div
          id="whatsapp-chat"
          className="w-[calc(100vw-40px)] max-w-[340px]
                     overflow-hidden rounded-2xl border
                     border-white/10 bg-[#111827] shadow-2xl"
        >

          {/* Header */}

          <div className="flex items-center gap-3 bg-[#075e54] p-4">

            <div className="flex h-11 w-11 items-center
                            justify-center rounded-full bg-white/15">
              <MessageCircle size={24} />
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-bold text-white">
                SYRVEX Technologies
              </h3>

              <p className="mt-1 text-xs text-emerald-100">
                Project Enquiries
              </p>
            </div>

            <button
              type="button"
              aria-label="Close WhatsApp chat"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 hover:bg-white/10"
            >
              <X size={20} />
            </button>

          </div>

          {/* Message */}

          <div className="space-y-4 p-5">

            <div className="rounded-xl bg-[#1e293b] p-4
                            text-sm leading-relaxed text-slate-200">

              <p>Hello! 👋</p>

              <p className="mt-2">
                Welcome to SYRVEX Technologies.
              </p>

              <p className="mt-2">
                How can we help you with your next project?
              </p>

            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2
                         rounded-xl bg-green-600 px-4 py-3
                         text-sm font-semibold text-white
                         transition-colors hover:bg-green-700"
            >
              <MessageCircle size={19} />

              Start Conversation

              <ArrowUpRight size={16} />
            </a>

            <p className="text-center text-xs text-slate-400">
              Opens WhatsApp
            </p>

          </div>

        </div>
      )}

      {/* Floating Button */}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={
          isOpen ? "Close WhatsApp" : "Open WhatsApp chat"
        }
        aria-expanded={isOpen}
        aria-controls={isOpen ? "whatsapp-chat" : undefined}
        className="flex h-14 w-14 items-center justify-center
                   rounded-full bg-green-500 text-white
                   shadow-[0_8px_30px_rgba(34,197,94,0.3)]
                   transition-transform hover:scale-105"
      >
        {isOpen ? <X size={27} /> : <MessageCircle size={29} />}
      </button>

    </div>
  );
}
