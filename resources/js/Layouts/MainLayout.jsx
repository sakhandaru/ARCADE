import Header from '@/Components/Header';
import Sidebar from '@/Components/Sidebar';
import Footer from '@/Components/Footer';
import WhatsAppFloat from '@/Components/WhatsAppFloat';
import GSAPRegistry from '@/lib/GSAPRegistry';
import Lenis from 'lenis';

export default function MainLayout({ children }) {
    useEffect(() => {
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

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <GSAPRegistry>
            <div className="bg-background text-foreground min-h-screen selection:bg-[#FF6B00] selection:text-white">
                <Header />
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
