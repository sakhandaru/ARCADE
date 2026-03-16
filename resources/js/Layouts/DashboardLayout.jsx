import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Layers,
    GitBranch,
    FileText,
    BookOpenText,
    Users, 
    Receipt, 
    CreditCard, 
    BookOpen, 
    Settings, 
    LogOut,
    Menu,
    X,
    ChevronRight,
    Building2,
    Briefcase
} from 'lucide-react';
import RoleSwitcher from '../Components/Dev/RoleSwitcher';
import GSAPRegistry from '@/lib/GSAPRegistry';

export default function DashboardLayout({ children }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { url } = usePage();

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Clients', href: '/admin/clients', icon: Building2 },
        { name: 'Projects', href: '/admin/projects', icon: Briefcase },
        { name: 'Tasks', href: '/admin/tasks', icon: Layers },
        { name: 'Repositories', href: '/admin/repositories', icon: GitBranch },
        { name: 'Documents', href: '/admin/documents', icon: FileText },
        { name: 'Knowledge', href: '/admin/knowledge', icon: BookOpenText },
        { name: 'Hunters (CRM)', href: '/admin/hunters', icon: Users },
        { name: 'Invoices', href: '/admin/invoices', icon: Receipt },
        { name: 'Payroll', href: '/admin/payroll', icon: CreditCard },
        { name: 'SOPs', href: '/admin/sops', icon: BookOpen },
        { name: 'Administration', href: '/admin/users', icon: Settings },
    ];

    return (
        <GSAPRegistry>
            <div className="min-h-screen bg-[#050505] text-white selection:bg-[#FF6B00] selection:text-white dashboard-surface">
                {/* Desktop Sidebar */}
                <aside className="fixed top-0 left-0 h-screen w-64 bg-neutral-900/50 border-r border-white/5 backdrop-blur-xl z-40 hidden lg:flex flex-col">
                    <div className="p-8">
                        <Link href="/" className="text-xl font-bold font-creato tracking-tighter uppercase">
                            ARCADE
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 space-y-2 mt-4">
                        {navigation.map((item) => {
                            const isActive = item.href === '/admin' 
                                ? url === '/admin' || url === '/admin/'
                                : url.startsWith(item.href);
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                                        isActive 
                                            ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/20' 
                                            : 'text-white/40 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'group-hover:text-[#FF6B00]'}`} />
                                    <span className="font-azeret text-xs uppercase tracking-widest font-medium">
                                        {item.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-white/5 space-y-4">
                        <RoleSwitcher />
                        <button className="flex items-center gap-3 w-full px-4 py-3 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all font-azeret text-xs uppercase tracking-widest">
                            <LogOut className="w-5 h-5" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </aside>

                {/* Mobile Header */}
                <header className="fixed top-0 left-0 w-full h-20 bg-neutral-900/50 border-b border-white/5 backdrop-blur-xl z-40 lg:hidden flex items-center justify-between px-6">
                    <Link href="/" className="text-xl font-bold font-creato tracking-tighter uppercase">
                        ARCADE
                    </Link>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </header>

                {/* Main Content */}
                <main className="lg:pl-64 pt-20 lg:pt-0 min-h-screen">
                    <div className="p-8 lg:p-12 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>

                {/* Mobile Bottom Navigation or Sidebar can be implemented here */}
            </div>
        </GSAPRegistry>
    );
}
