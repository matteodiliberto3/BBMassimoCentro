"use client";

import type { ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, CalendarCheck, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { tapScale } from "@/components/motion/spring";
import { siteConfig } from "@/config/site";

type Action = {
  key: string;
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  external?: boolean;
};

function buildActions(): Action[] {
  const book: Action = {
    key: "book",
    href: "#prenota",
    label: "Prenota",
    icon: CalendarCheck,
  };

  if (siteConfig.telHref && siteConfig.whatsappHref) {
    return [
      {
        key: "call",
        href: siteConfig.telHref,
        label: "Chiama",
        icon: Phone,
      },
      {
        key: "wa",
        href: siteConfig.whatsappHref,
        label: "WhatsApp",
        icon: MessageCircle,
        external: true,
      },
      book,
    ];
  }

  if (siteConfig.telHref) {
    return [
      {
        key: "call",
        href: siteConfig.telHref,
        label: "Chiama",
        icon: Phone,
      },
      {
        key: "ig",
        href: siteConfig.instagram,
        label: "Instagram",
        icon: InstagramIcon,
        external: true,
      },
      book,
    ];
  }

  if (siteConfig.whatsappHref) {
    return [
      {
        key: "wa",
        href: siteConfig.whatsappHref,
        label: "WhatsApp",
        icon: MessageCircle,
        external: true,
      },
      {
        key: "ig",
        href: siteConfig.instagram,
        label: "Instagram",
        icon: InstagramIcon,
        external: true,
      },
      book,
    ];
  }

  return [
    {
      key: "ig",
      href: siteConfig.instagram,
      label: "Instagram",
      icon: InstagramIcon,
      external: true,
    },
    {
      key: "map",
      href: "#dove-siamo",
      label: "Mappa",
      icon: MapPin,
    },
    book,
  ];
}

export function QuickActionsBar() {
  const reduce = useReducedMotion();
  const actions = buildActions();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="pointer-events-auto mx-auto max-w-lg px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
        <motion.nav
          aria-label="Azioni rapide"
          initial={reduce ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          className="flex items-stretch justify-between gap-2 rounded-2xl border border-black/[0.06] bg-[#FAFAFA]/95 p-2 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-md"
        >
          {actions.map((a) => (
            <motion.a
              key={a.key}
              href={a.href}
              {...(a.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              whileTap={{ scale: tapScale }}
              className="flex min-h-[56px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A]/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B9A84] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA]"
            >
              <a.icon className="h-6 w-6 shrink-0" aria-hidden />
              <span className="text-center text-xs font-semibold leading-none">
                {a.label}
              </span>
            </motion.a>
          ))}
        </motion.nav>
      </div>
    </div>
  );
}
