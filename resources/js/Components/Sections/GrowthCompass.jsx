import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MoveRight } from "lucide-react";

export default function GrowthCompass() {
  const triggerRef = useRef(null);
  const containerRef = useRef(null);

  const phases = [
    {
      id: "01",
      title: "Memulai (Start)",
      desc: "Validasi ide bisnis ke pasar, bangun sistem dasar, dan dapatkan pelanggan pertama Anda dengan fondasi digital yang benar.",
    },
    {
      id: "02",
      title: "Merapikan (Systemize)",
      desc: "Bisnis sudah jalan tapi operasional masih manual? Waktunya membangun sistem otomatis agar tim bekerja lebih tangkas dan minim error.",
    },
    {
      id: "03",
      title: "Berekspansi (Scale Up)",
      desc: "Siap buka cabang baru atau menguasai pangsa pasar yang lebih besar? Kami siapkan arsitektur teknologi berskala besar untuk mendukung growth Anda.",
    },
  ];

  useGSAP(
    () => {
      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          const container = containerRef.current;
          if (!container) return;

          const totalScroll = container.scrollWidth - window.innerWidth;

          const pinTween = gsap.to(container, {
            x: () => -totalScroll,
            ease: "none",
            scrollTrigger: {
              trigger: triggerRef.current,
              start: "top+=1 top",
              end: () => `+=${totalScroll}`,
              scrub: 1,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Text reveal per card
          const cards = gsap.utils.toArray(".compass-card");

          cards.forEach((card) => {
            const text = card.querySelector(".reveal-text");
            if (!text) return;

            gsap.fromTo(
              text,
              { yPercent: 100 },
              {
                yPercent: 0,
                ease: "power4.out",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: pinTween,
                  start: "left center",
                },
              },
            );
          });

          return () => {
            pinTween.kill();
          };
        },

        "(max-width: 1023px)": () => {
          gsap.set(containerRef.current, { clearProps: "all" });
        },
      });
    },
    { scope: triggerRef },
  );

  return (
    <section
      ref={triggerRef}
      className="bg-background relative z-10 overflow-hidden border-y border-white/5"
    >
      {/* Technical Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none z-0">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div
        ref={containerRef}
        className="flex flex-col w-full h-auto md:flex-row md:w-[400vw] md:h-screen items-center relative z-10"
      >
        <div className="w-full py-24 md:w-screen md:h-screen flex flex-col justify-center px-10 md:px-24 shrink-0 relative">
          <h2 className="text-2xl md:text-5xl font-creato font-bold text-white mb-6 tracking-tight">
            Growth Compass <span className="text-[#FF6B00]">ARCIPTA</span>
          </h2>
          <p className="font-azeret text-neutral-500 max-w-2xl text-lg leading-relaxed">
            Kebutuhan digital setiap bisnis berbeda, tergantung di titik mana
            posisi Anda sekarang. Temukan <b>Direction</b> yang paling pas untuk
            Anda.
          </p>
        </div>

        {phases.map((phase, index) => (
          <div
            key={phase.id}
            className="compass-card w-full py-24 md:w-screen md:h-screen flex flex-col justify-center px-6 md:px-24 relative shrink-0 border-l border-white/5"
          >
            {/* Unified Phase Numbering Style - Subtle Gray */}
            <div className="absolute top-12 left-6 md:left-24 font-azeret text-7xl md:text-9xl font-thin text-white/10 pointer-events-none select-none">
                {phase.id}
            </div>

            <div className="relative z-10 max-w-5xl">
              <div className="mb-4 overflow-hidden">
                <span className="font-azeret text-sm tracking-[0.3em] text-[#FF6B00] uppercase block">
                  Phase_{phase.id}
                </span>
              </div>

              <div className="overflow-hidden mb-10">
                <h3 className="reveal-text text-3xl md:text-6xl font-creato font-bold text-white leading-none tracking-tight">
                  {phase.title}
                </h3>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                <p className="font-azeret text-sm text-neutral-400 leading-relaxed max-w-3xl opacity-80">
                  {phase.desc}
                </p>

                <div className="flex justify-start md:justify-end shrink-0">
                  <button className="group relative px-8 py-3.5 border border-white/20 rounded-full font-azeret text-sm hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3">
                    Explore Phase <MoveRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
