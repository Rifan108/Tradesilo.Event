"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { BRAND } from "@/data/brand";

export function StickyWhatsApp() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tradesilo Event Planners on WhatsApp"
      data-cursor="CHAT"
      className="fixed right-3 bottom-3 z-40 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-midnight/90 px-3.5 py-2.5 text-[11px] font-bold tracking-[0.14em] text-gold uppercase shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-gold hover:text-midnight sm:right-6 sm:bottom-6 sm:gap-2.5 sm:px-4 sm:py-3 sm:text-xs"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
      <span className="sm:hidden">Chat</span>
    </a>
  );
}
