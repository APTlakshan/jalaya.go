"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  CONTACT_CHANNELS,
  GUIDE_DETAILS,
  type ContactChannelId,
} from "../data/contact";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M12 2.8A9.2 9.2 0 0 0 4.1 16.7L3 21l4.4-1.1A9.2 9.2 0 1 0 12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 8.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.6 1.1 2.7c.1.2 1.8 2.9 4.5 4 2.2.9 2.7.7 3.2.6.5 0 1.6-.6 1.8-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3-.3-.1-1.5-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.2-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.8-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5l-.8-1.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <rect
        x="3.2"
        y="3.2"
        width="17.6"
        height="17.6"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M14.2 20.4v-7.3h2.4l.4-2.8h-2.8V8.5c0-.8.2-1.4 1.4-1.4h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.7v2.8h2.5v7.3h3Z"
        fill="currentColor"
      />
    </svg>
  );
}

const CHANNEL_ICONS: Record<ContactChannelId, ReactNode> = {
  whatsapp: <WhatsAppIcon />,
  instagram: <InstagramIcon />,
  facebook: <FacebookIcon />,
  email: <Mail className="h-[18px] w-[18px]" />,
  googleMaps: <MapPin className="h-[18px] w-[18px]" />,
};

function ContourBackdrop() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 24 });

  const shiftX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const shiftY = useTransform(smoothY, [-1, 1], [-12, 12]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [pointerX, pointerY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft breathing ambient gradient behind card */}
      <motion.div
        animate={{
          scale: [1, 1.07, 1],
          opacity: [0.32, 0.46, 0.32],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px] md:h-[680px] md:w-[820px]"
        style={{
          background:
            "radial-gradient(circle, rgba(58,125,98,0.38) 0%, rgba(216,197,160,0.12) 55%, transparent 100%)",
        }}
      />

      {/* Organic Topographic Contour Lines */}
      <motion.svg
        style={{ x: shiftX, y: shiftY }}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-[-4%] h-[108%] w-[108%]"
      >
        {/* Top-left ridge contours */}
        <g stroke="#F4F1EA" strokeOpacity="0.09" strokeWidth="1.05">
          <path d="M-120 260 C 90 150, 260 280, 460 175 C 620 90, 740 40, 860 -40" />
          <path d="M-120 330 C 120 210, 300 340, 500 225 C 660 135, 800 75, 940 -40" />
          <path
            className="animate-contour-drift"
            strokeDasharray="10 12"
            d="M-120 405 C 150 275, 340 405, 550 275 C 715 175, 860 110, 1020 -40"
          />
          <path d="M-120 485 C 185 345, 380 470, 600 330 C 770 220, 920 150, 1100 -40" />
        </g>

        {/* Bottom-right mountain contour rings */}
        <g stroke="#F4F1EA" strokeOpacity="0.08" strokeWidth="1.05">
          <path d="M980 940 C 1020 770, 1160 690, 1320 695 C 1430 698, 1510 760, 1560 850" />
          <path d="M890 940 C 940 720, 1110 615, 1310 625 C 1445 632, 1530 700, 1580 800" />
          <path
            className="animate-contour-drift"
            strokeDasharray="8 14"
            d="M800 940 C 860 670, 1060 540, 1300 555 C 1460 565, 1550 645, 1600 750"
          />
          <path d="M705 940 C 780 620, 1010 470, 1290 485 C 1480 495, 1570 585, 1620 700" />
        </g>

        {/* Subtle closed summit ring on upper right */}
        <g stroke="#D8C5A0" strokeOpacity="0.09" strokeWidth="1">
          <path d="M1080 120 C 1175 65, 1315 80, 1365 165 C 1412 245, 1345 340, 1225 352 C 1100 365, 1005 280, 1030 190 C 1040 155, 1055 135, 1080 120 Z" />
          <path d="M1125 155 C 1190 118, 1285 128, 1320 185 C 1352 240, 1305 305, 1222 314 C 1138 322, 1072 265, 1090 202 C 1097 178, 1108 165, 1125 155 Z" />
          <path d="M1168 188 C 1208 166, 1262 172, 1282 206 C 1302 238, 1274 276, 1225 280 C 1175 285, 1136 252, 1146 215 C 1150 201, 1157 194, 1168 188 Z" />
        </g>

        {/* Soft lower-left contour curve */}
        <g stroke="#D8C5A0" strokeOpacity="0.07" strokeWidth="1">
          <path d="M-80 650 C 40 610, 180 655, 250 745 C 315 828, 285 910, 210 950" />
          <path d="M-80 725 C 20 690, 135 725, 190 795 C 242 860, 218 920, 155 950" />
        </g>
      </motion.svg>
    </div>
  );
}

export function SimpleContactCard() {
  const [hoveredId, setHoveredId] = useState<ContactChannelId | null>(null);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh w-full items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
        <ContourBackdrop />

        {/* Centered Contact Card: Vertical on Mobile, Horizontal Spread on Desktop */}
        <motion.main
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={handleCardPointerMove}
          className="group/card relative z-10 w-full max-w-[430px] overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#111915]/88 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.88)] backdrop-blur-2xl md:max-w-[820px] lg:max-w-[920px]"
        >
          {/* Subtle pointer sheen on desktop hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
            style={{
              background:
                "radial-gradient(420px circle at var(--mx, 50%) var(--my, 30%), rgba(244, 241, 234, 0.06), transparent 65%)",
            }}
          />

          {/* Top Section: Single Guide Photo + Guide Details */}
          <div className="flex flex-col md:grid md:grid-cols-12">
            {/* Single Guide Photo */}
            <div className="group/photo relative h-72 w-full overflow-hidden bg-[#0B120F] sm:h-80 md:col-span-5 md:h-full md:min-h-[300px]">
              <motion.div
                initial={{ scale: 1.08, opacity: 0.75 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={GUIDE_DETAILS.photo.src}
                  alt={GUIDE_DETAILS.photo.alt}
                  fill
                  preload
                  placeholder="blur"
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-[center_58%] transition-transform duration-700 ease-out group-hover/photo:scale-[1.03]"
                />
              </motion.div>

              {/* Seamless gradient melt into card surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111915] via-[#111915]/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#111915]/15 md:to-[#111915]"
              />
            </div>

            {/* Guide Details */}
            <div className="relative z-10 -mt-6 px-6 pb-5 sm:px-7 md:col-span-7 md:mt-0 md:flex md:flex-col md:justify-center md:px-9 md:py-10">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.14,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F4F1EA] sm:text-[42px] lg:text-5xl">
                  {GUIDE_DETAILS.businessName}
                </h1>
                <p className="mt-1.5 text-base font-medium text-[#D8C5A0] md:text-lg">
                  {GUIDE_DETAILS.guideName}
                </p>
                <p className="mt-2.5 max-w-md text-[13.5px] leading-relaxed text-[#9EB0A6] md:text-sm">
                  {GUIDE_DETAILS.description}
                </p>
              </motion.div>
            </div>
          </div>

          <div className="h-px w-full bg-white/[0.08]" />

          {/* Contact Links: Vertical Stack on Mobile, Horizontal Spread on Desktop */}
          <div className="relative z-10 px-6 py-5 sm:px-7 md:px-8 md:py-6">
            <nav
              aria-label="Contact links"
              onMouseLeave={() => setHoveredId(null)}
              className="grid grid-cols-1 gap-2 md:grid-cols-5 md:gap-2.5"
            >
              {CONTACT_CHANNELS.map((channel, index) => {
                const isHovered = hoveredId === channel.id;

                return (
                  <motion.a
                    key={channel.id}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    onMouseEnter={() => setHoveredId(channel.id)}
                    onFocus={() => setHoveredId(channel.id)}
                    onBlur={() => setHoveredId(null)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.2 + index * 0.05,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="group/link relative grid min-h-[54px] grid-cols-[auto_1fr_auto] items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 transition-colors duration-200 hover:border-white/[0.22] md:min-h-[108px] md:grid-cols-[1fr_auto] md:grid-rows-[auto_1fr] md:items-start md:gap-x-2 md:gap-y-4 md:p-4"
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="contactHoverPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-2xl bg-white/[0.065]"
                      />
                    )}

                    {/* Monochrome White Icon */}
                    <span className="relative z-10 col-start-1 row-start-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.05] text-white transition-transform duration-300 group-hover/link:scale-105">
                      {CHANNEL_ICONS[channel.id]}
                    </span>

                    {/* Channel Label */}
                    <span className="relative z-10 col-start-2 row-start-1 text-[15px] font-medium tracking-tight text-white md:col-span-2 md:col-start-1 md:row-start-2 md:self-start md:text-[13.5px] md:leading-snug">
                      {channel.label}
                    </span>

                    {/* Arrow */}
                    <ArrowUpRight className="relative z-10 col-start-3 row-start-1 h-4 w-4 shrink-0 text-white/55 transition-all duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-white md:col-start-2 md:row-start-1 md:self-start" />
                  </motion.a>
                );
              })}
            </nav>
          </div>
        </motion.main>
      </div>
    </MotionConfig>
  );
}
