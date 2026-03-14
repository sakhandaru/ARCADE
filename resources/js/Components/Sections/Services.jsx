import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANIMATION_CONFIG, SCROLL_TRIGGER_CONFIG } from "@/lib/animations";

// --- Custom Architectural Illustrations (Blueprint Style) ---

const EnterpriseIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16">
    <path
      d="M20 40 L50 25 L80 40 L50 55 Z"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <path
      d="M20 53 L50 38 L80 53 L50 68 Z"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.6"
    />
    <path
      d="M20 66 L50 51 L80 66 L50 81 Z"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.3"
    />
    <line
      x1="50"
      y1="25"
      x2="50"
      y2="81"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeDasharray="3 2"
    />
    <circle
      cx="50"
      cy="53"
      r="3.5"
      stroke="#ff6b00"
      strokeWidth="1"
      fill="black"
      className="group-hover:fill-[#ff6b00] transition-colors duration-500"
    />
  </svg>
);

const AnalyticsIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16">
    <rect
      x="15"
      y="20"
      width="70"
      height="60"
      rx="2"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <line
      x1="30"
      y1="20"
      x2="30"
      y2="80"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <line
      x1="30"
      y1="35"
      x2="85"
      y2="35"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.5"
    />
    <path
      d="M40 65 L50 50 L60 60 L75 45"
      stroke="#ff6b00"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="40" cy="65" r="1.5" fill="#ff6b00" />
    <circle cx="75" cy="45" r="1.5" fill="#ff6b00" />
    <rect x="20" y="30" width="5" height="1" fill="currentColor" opacity="0.3" />
    <rect x="20" y="40" width="5" height="1" fill="currentColor" opacity="0.3" />
    <rect x="20" y="50" width="5" height="1" fill="currentColor" opacity="0.3" />
  </svg>
);

const MobileIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16">
    <rect
      x="32"
      y="10"
      width="36"
      height="80"
      rx="5"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <rect
      x="36"
      y="25"
      width="28"
      height="40"
      stroke="currentColor"
      strokeWidth="0.5"
      opacity="0.4"
    />
    <circle cx="50" cy="78" r="3" stroke="#ff6b00" strokeWidth="0.8" />
    <rect
      x="45"
      y="40"
      width="25"
      height="15"
      rx="2"
      fill="black"
      stroke="#ff6b00"
      strokeWidth="0.8"
      className="group-hover:fill-[#ff6b00] transition-colors duration-500"
    />
    <path d="M50 47.5 H65" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

const WebIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16">
    <rect
      x="15"
      y="20"
      width="70"
      height="55"
      rx="3"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <rect
      x="15"
      y="20"
      width="70"
      height="12"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.4"
    />
    <circle cx="22" cy="26" r="1.5" fill="#ff6b00" />
    <circle cx="32" cy="45" r="5" stroke="#ff6b00" strokeWidth="0.8" />
    <rect
      x="42"
      y="42"
      width="30"
      height="1.5"
      fill="currentColor"
      opacity="0.4"
    />
    <rect
      x="42"
      y="47"
      width="20"
      height="1.5"
      fill="currentColor"
      opacity="0.4"
    />
    <rect
      x="25"
      y="58"
      width="15"
      height="10"
      stroke="currentColor"
      strokeWidth="0.5"
      opacity="0.3"
    />
    <rect
      x="45"
      y="58"
      width="15"
      height="10"
      stroke="currentColor"
      strokeWidth="0.5"
      opacity="0.3"
    />
    <rect
      x="65"
      y="58"
      width="10"
      height="10"
      stroke="currentColor"
      strokeWidth="0.5"
      opacity="0.3"
    />
  </svg>
);

const IntegrationIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16">
    <circle
      cx="35"
      cy="35"
      r="16"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeDasharray="4 2"
    />
    <circle
      cx="65"
      cy="65"
      r="16"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeDasharray="4 2"
    />
    <path
      d="M35 35 C35 65, 65 35, 65 65"
      stroke="#ff6b00"
      strokeWidth="1"
      strokeDasharray="2 2"
      opacity="0.6"
    />
    <circle cx="35" cy="35" r="4" fill="#ff6b00" />
    <circle cx="65" cy="65" r="4" fill="#ff6b00" />
    <path
      d="M45 50 H55"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

const CustomIcon = () => (
  <svg viewBox="0 0 100 100" fill="none" className="w-16 h-16">
    <rect
      x="20"
      y="20"
      width="60"
      height="60"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeDasharray="4 4"
      opacity="0.3"
    />
    <rect
      x="40"
      y="35"
      width="35"
      height="45"
      stroke="#ff6b00"
      strokeWidth="1.2"
      fill="black"
      className="group-hover:fill-[#ff6b00] transition-colors duration-500"
    />
    <rect
      x="45"
      y="40"
      width="10"
      height="10"
      stroke="currentColor"
      strokeWidth="0.5"
    />
    <line x1="45" y1="55" x2="65" y2="55" stroke="currentColor" strokeWidth="0.8" />
    <line x1="45" y1="65" x2="60" y2="65" stroke="currentColor" strokeWidth="0.8" />
    <path d="M20 35 V20 H35" stroke="currentColor" strokeWidth="0.8" />
  </svg>
);

export default function Services() {
  const containerRef = useRef(null);
  const gridRef = useRef(null);

  const services = [
    {
      title: "Enterprise Systems",
      description: "Pengembangan sistem ERP dan manajemen internal perusahaan.",
      icon: EnterpriseIcon,
    },
    {
      title: "Business Dashboard",
      description: "Visualisasi data dan pelaporan untuk analisa bisnis.",
      icon: AnalyticsIcon,
    },
    {
      title: "Mobile Applications",
      description: "Pembuatan aplikasi mobile untuk platform Android dan iOS.",
      icon: MobileIcon,
    },
    {
      title: "Corporate Websites",
      description:
        "Website profil perusahaan dengan desain modern dan responsif.",
      icon: WebIcon,
    },
    {
      title: "System Integration",
      description: "Integrasi sistem dan konektivitas data antar platform.",
      icon: IntegrationIcon,
    },
    {
      title: "Custom Software",
      description:
        "Solusi perangkat lunak yang dibangun khusus sesuai kebutuhan.",
      icon: CustomIcon,
    },
  ];

  useGSAP(
    () => {
      const items = gridRef.current?.children;
      if (items) {
        gsap.from(items, {
          scrollTrigger: {
            trigger: gridRef.current,
            start: SCROLL_TRIGGER_CONFIG.start,
            toggleActions: SCROLL_TRIGGER_CONFIG.toggleActions,
          },
          y: ANIMATION_CONFIG.distance.medium,
          opacity: 0,
          duration: ANIMATION_CONFIG.duration.medium,
          stagger: 0.1,
          ease: ANIMATION_CONFIG.ease.outQuart,
        });
      }
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="py-32 px-6 bg-background">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <h2 className="text-4xl md:text-6xl font-creato font-bold max-w-xl">
            Layanan Konkret
            <br />{" "}
            <span className="text-neutral-400">Yang biasa kami kerjakan.</span>
          </h2>
          <p className="font-azeret text-sm max-w-xs text-right opacity-60">
            Output yang terukur. Deliverables yang jelas. Stack teknologi
            modern. Disesuaikan dengan kebutuhan Anda.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {services.map((service, i) => (
            <div
              key={i}
              className="group aspect-4/3 bg-background p-8 flex flex-col justify-between border border-neutral-800 hover:bg-neutral-900 transition-colors duration-500 will-change-transform"
            >
              <div className="text-neutral-700 group-hover:text-[#ff6b00] transition-colors duration-500">
                <service.icon />
              </div>

              <div className="space-y-3 group-hover:translate-x-2 transition-transform duration-300">
                <h3 className="text-2xl font-creato font-medium text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-500 font-azeret leading-relaxed max-w-xs">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
