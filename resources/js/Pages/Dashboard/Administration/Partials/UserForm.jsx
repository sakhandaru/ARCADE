import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { User, Save, Lock } from 'lucide-react';

export default function UserForm({ user = null, roles, onSuccess }) {
    const isEdit = !!user;

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        role_id: user?.role_id ?? roles?.[0]?.id ?? '',
        status: user?.status ?? 'active',
    });

    useEffect(() => {
        if (user) {
            setData({
                name: user.name ?? '',
                email: user.email ?? '',
                password: '',
                role_id: user.role_id ?? roles?.[0]?.id ?? '',
                status: user.status ?? 'active',
            });
        } else {
            reset();
        }
    }, [user]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/users/${user.id}`, {
                onSuccess: () => onSuccess(),
            });
        } else {
            post('/admin/users', {
                onSuccess: () => {
                    reset();
                    onSuccess();
                },
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 p-6 rounded-2xl bg-white/2 border border-white/5">
                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Full Name</label>
                    <input 
                        type="text"
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. Alexander Pierce"
                    />
                    {errors.name && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.name}</div>}
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Email Address</label>
                    <input 
                        type="email"
                        value={data.email}
                        onChange={e => setData('email', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. alex@arcade.engineering"
                    />
                    {errors.email && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.email}</div>}
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">
                        {isEdit ? "New Password (Optional)" : "Initial Password"}
                    </label>
                    <div className="relative">
                        <input 
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                            placeholder={isEdit ? "Leave blank to keep current" : "Minimum 8 characters"}
                        />
                        <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    </div>
                    {errors.password && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.password}</div>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Security Role</label>
                        <select 
                            value={data.role_id}
                            onChange={e => setData('role_id', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        >
                            <option value="">No Role</option>
                            {roles.map(role => (
                                <option key={role.id} value={role.id} className="bg-neutral-900">{role.name}</option>
                            ))}
                        </select>
                        {errors.role_id && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.role_id}</div>}
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Account Status</label>
                        <select 
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        >
                            <option value="active" className="bg-neutral-900">Active</option>
                            <option value="inactive" className="bg-neutral-900">Inactive</option>
                            <option value="suspended" className="bg-neutral-900">Suspended</option>
                        </select>
                        {errors.status && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.status}</div>}
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button 
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#FF6B00] text-white px-8 py-4 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/20 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {processing ? (isEdit ? 'Syncing...' : 'Provisioning...') : (isEdit ? 'Update Identity' : 'Provision User')}
                </button>
            </div>
        </form>
    );
}
