import React from 'react';
import Header from '@/Components/Header';
import Sidebar from '@/Components/Sidebar';
import Footer from '@/Components/Footer';
import WhatsAppFloat from '@/Components/WhatsAppFloat';
import GSAPRegistry from '@/lib/GSAPRegistry';
import Lenis from 'lenis';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function MainLayout({ children }) {
    useGSAP(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        });

        // Synchronize Lenis with ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        const updateCallback = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateCallback);
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
            gsap.ticker.remove(updateCallback);
        };
    }, []);

    return (
        <GSAPRegistry>
            <div className="bg-background text-foreground min-h-screen selection:bg-[#FF6B00] selection:text-white">
                {/* <Header /> */}
                <Sidebar />
                <main className="relative z-10">
                    {children}
                </main>
                <Footer />
                <WhatsAppFloat />
            </div>
        </GSAPRegistry>
    );
}
