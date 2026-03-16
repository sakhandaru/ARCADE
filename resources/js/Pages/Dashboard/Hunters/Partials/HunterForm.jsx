import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function HunterForm({ hunter = null, onSuccess }) {
    const { data, setData, post, patch, processing, errors, reset } = useForm({
        name: hunter?.name || '',
        email: hunter?.email || '',
        company: hunter?.company || '',
        source: hunter?.source || 'website',
        status: hunter?.status || 'candidate',
        github_profile: hunter?.github_profile || '',
        portfolio_url: hunter?.portfolio_url || '',
        notes: hunter?.notes || '',
    });

    useEffect(() => {
        if (hunter) {
            setData({
                name: hunter.name || '',
                email: hunter.email || '',
                company: hunter.company || '',
                source: hunter.source || 'website',
                status: hunter.status || 'candidate',
                github_profile: hunter.github_profile || '',
                portfolio_url: hunter.portfolio_url || '',
                notes: hunter.notes || '',
            });
        }
    }, [hunter]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (hunter) {
            patch(`/admin/hunters/${hunter.id}`, {
                onSuccess: () => onSuccess?.(),
            });
        } else {
            post('/admin/hunters', {
                onSuccess: () => {
                    reset();
                    onSuccess?.();
                },
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Full Name</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="John Doe"
                        value={data.name} 
                        onChange={(e) => setData('name', e.target.value)} 
                        required
                    />
                    {errors.name && <p className="text-red-400 text-[10px] mt-1">{errors.name}</p>}
                </div>
                
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Email Address</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="john@example.com"
                        type="email"
                        value={data.email} 
                        onChange={(e) => setData('email', e.target.value)} 
                        required
                    />
                    {errors.email && <p className="text-red-400 text-[10px] mt-1">{errors.email}</p>}
                </div>

                <div className="space-y-2 text-xs">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Company / Organization</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="Independent"
                        value={data.company} 
                        onChange={(e) => setData('company', e.target.value)} 
                    />
                </div>

                <div className="space-y-2 text-xs">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Source / Referral</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="Direct"
                        value={data.source} 
                        onChange={(e) => setData('source', e.target.value)} 
                    />
                </div>

                <div className="space-y-2 text-xs">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Pool Status</label>
                    <select 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all appearance-none cursor-pointer"
                        value={data.status} 
                        onChange={(e) => setData('status', e.target.value)}
                    >
                        <option value="candidate" className="bg-[#0D0D0D]">Candidate</option>
                        <option value="approved" className="bg-[#0D0D0D]">Approved</option>
                        <option value="active" className="bg-[#0D0D0D]">Active</option>
                        <option value="blacklisted" className="bg-[#0D0D0D]">Blacklisted</option>
                    </select>
                </div>

                <div className="space-y-2 text-xs">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">GitHub Profile</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="github.com/..."
                        value={data.github_profile} 
                        onChange={(e) => setData('github_profile', e.target.value)} 
                    />
                </div>

                <div className="space-y-2 text-xs md:col-span-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Portfolio URL</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="https://..."
                        value={data.portfolio_url} 
                        onChange={(e) => setData('portfolio_url', e.target.value)} 
                    />
                </div>

                <div className="space-y-2 text-xs md:col-span-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Internal Notes</label>
                    <textarea 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all min-h-[100px] resize-none"
                        placeholder="Enter specific hunter qualifications or background..."
                        value={data.notes} 
                        onChange={(e) => setData('notes', e.target.value)} 
                    />
                </div>
            </div>

            <button 
                type="submit" 
                disabled={processing}
                className="w-full px-6 py-4 rounded-xl bg-[#FF6B00] text-white font-azeret text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20 disabled:opacity-50"
            >
                {processing ? 'Synchronizing...' : hunter ? 'Update Hunter Profile' : 'Register New Hunter'}
            </button>
        </form>
    );
}
