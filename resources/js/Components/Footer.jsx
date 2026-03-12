import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from '@inertiajs/react';

export default function Footer() {
    const footerRef = useRef(null);
    const logoRef = useRef(null);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Growth Compass", href: "/growth-compass" },
        { name: "Portfolio", href: "/portfolio" },
    ];

    const socialLinks = [
        { name: "LinkedIn", href: "#" },
        { name: "Instagram", href: "#" },
        { name: "X (Twitter)", href: "#" },
        { name: "TikTok", href: "#" },
    ];

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: footerRef.current,
                start: "top 85%",
                toggleActions: "play none none reverse",
            }
        });

        tl.from(logoRef.current, {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
        });

        tl.from(".footer-column", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.6");
    }, { scope: footerRef });

    return (
        <footer
            ref={footerRef}
            className="bg-black text-white pt-24 pb-12 px-6 overflow-hidden border-t border-white/5"
        >
            <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
                    <div className="md:col-span-5">
                        <div className="overflow-hidden">
                            <h2
                                ref={logoRef}
                                className="text-6xl md:text-8xl font-creato font-bold tracking-tighter mb-8"
                            >
                                Arcipta.com
                            </h2>
                        </div>
                        <p className="font-azeret text-neutral-500 max-w-sm leading-relaxed uppercase text-sm tracking-wide">
                            We design digital futures, not just code. Level up your business direction with us.
                        </p>
                    </div>

                    <div className="md:col-span-2 footer-column">
                        <h3 className="text-[10px] font-azeret text-neutral-600 uppercase tracking-[0.2em] mb-6">Navigation</h3>
                        <ul className="flex flex-col gap-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="font-azeret text-xs uppercase tracking-widest hover:text-[#FF6B00] transition-colors duration-300">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2 footer-column">
                        <h3 className="text-[10px] font-azeret text-neutral-600 uppercase tracking-[0.2em] mb-6">Socials</h3>
                        <ul className="flex flex-col gap-3">
                            {socialLinks.map((social) => (
                                <li key={social.name}>
                    <a href={social.href} className="group flex items-center gap-2 font-azeret text-xs uppercase tracking-widest hover:text-[#FF6B00] transition-colors duration-300">
                        <span className="w-0 h-px bg-[#FF6B00] transition-all duration-300 group-hover:w-3"></span>
                        {social.name}
                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-3 footer-column">
                        <h3 className="text-[10px] font-azeret text-neutral-600 uppercase tracking-[0.2em] mb-6">Contact</h3>
                        <div className="flex flex-col gap-6 font-azeret text-xs uppercase tracking-widest">
                            <div>
                                <p className="text-neutral-500 mb-1 italic">Address</p>
                                <p>Semarang, Central Java, Indonesia</p>
                            </div>
                            <div>
                                <p className="text-neutral-500 mb-1 italic">Email</p>
                                <a href="mailto:hello@arcipta.com" className="hover:text-[#FF6B00] transition-colors">hello@arcipta.com</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-azeret text-[10px] text-neutral-700 uppercase tracking-[0.3em]">
                        © 2025 Arcipta Digital Agency. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
