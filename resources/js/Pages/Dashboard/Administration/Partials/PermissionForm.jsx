import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Key, Save } from 'lucide-react';

export default function PermissionForm({ permission = null, onSuccess }) {
    const isEdit = !!permission;

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        name: permission?.name ?? '',
    });

    useEffect(() => {
        if (permission) {
            setData('name', permission.name);
        } else {
            reset();
        }
    }, [permission]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/permissions/${permission.id}`, {
                onSuccess: () => onSuccess(),
            });
        } else {
            post('/admin/permissions', {
                onSuccess: () => {
                    reset();
                    onSuccess();
                },
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="space-y-4 p-6 rounded-2xl bg-white/2 border border-white/5">
                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest text-[#FF6B00]">Permission Key</label>
                    <div className="relative">
                        <input 
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                            placeholder="e.g. delete_asset"
                        />
                        <Key className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    </div>
                    {errors.name && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.name}</div>}
                    <p className="text-[9px] font-azeret text-white/20 uppercase tracking-tight">
                        Define atomic access capabilities (e.g. view_financials).
                    </p>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button 
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#FF6B00] text-white px-8 py-4 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/20 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {processing ? (isEdit ? 'Syncing...' : 'Provisioning...') : (isEdit ? 'Update Key' : 'Provision Permission')}
                </button>
            </div>
        </form>
    );
}
