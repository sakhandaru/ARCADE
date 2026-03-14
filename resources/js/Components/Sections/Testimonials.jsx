import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Hendrawan",
    role: "CEO, Konstruksi Jaya",
    content:
      "Arcipta bukan sekadar vendor, tapi partner strategis. Mereka membantu kami mendefinisikan ulang branding digital kami sehingga lebih align dengan target market B2B korporat.",
    company: "PT Konstruksi Jaya",
  },
  {
    name: "Sarah Wijaya",
    role: "Founder, Glowskin",
    content:
      "Website yang dibangun tidak hanya cantik secara visual, tapi juga functional. Konversi penjualan kami meningkat 40% dalam bulan pertama setelah relaunch.",
    company: "Glowskin Aesthetic",
  },
  {
    name: "Budi Santoso",
    role: "Director, TechnoSol",
    content:
      "Approach 'Direction before Technology' mereka benar-benar terasa. Kami diajak berpikir strategis sebelum satu baris kode pun ditulis. Hasilnya sangat memuaskan.",
    company: "Techno Solutions",
  },
  {
    name: "Amanda Lie",
    role: "Marketing Head, Foodie",
    content:
      "Tim yang responsif dan sangat detail oriented. Animasi yang diterapkan di website kami sangat smooth dan memberikan kesan premium yang kami cari.",
    company: "Foodie Group",
  },
];

export default function Testimonials() {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);

  useGSAP(
    () => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const scrollerContent = Array.from(scroller.children);

      scrollerContent.forEach((item) => {
        const clone = item.cloneNode(true);
        scroller.appendChild(clone);
      });

      const totalWidth = scroller.scrollWidth / 2;

      gsap.to(scroller, {
        x: -totalWidth,
        ease: "none",
        duration: 40,
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="py-32 bg-background overflow-hidden relative border-t border-white/5"
    >
      <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-creato font-semibold mb-6">
          Impact Stories
        </h2>
        <p className="font-azeret text-neutral-500 max-w-2xl mx-auto">
          Apa kata mereka yang telah bertransformasi bersama Arcipta.
        </p>
      </div>

      {/* Marquee Container */}
      <div className="flex overflow-hidden select-none" style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
        <div
          ref={scrollerRef}
          className="flex gap-8 px-4 w-max hover:pause-animation cursor-grab active:cursor-grabbing"
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="w-[300px] md:w-[450px] flex flex-col gap-6 p-8 rounded-2xl bg-neutral-900/40 border border-white/5 backdrop-blur-sm shrink-0 hover:border-[#FF6B00]/30 transition-colors duration-300"
            >
              <Quote className="text-[#FF6B00] w-10 h-10 opacity-50" />
              <p className="font-azeret text-xs leading-relaxed text-neutral-300">
                "{t.content}"
              </p>
              <div className="mt-auto flex flex-col gap-1 border-l-2 border-[#FF6B00] pl-4">
                <h4 className="font-creato font-bold text-lg">{t.name}</h4>
                <p className="font-azeret text-sm text-neutral-500">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
