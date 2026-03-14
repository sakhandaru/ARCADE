import React from 'react';
import { usePage, useForm } from '@inertiajs/react';

export default function RoleSwitcher() {
    const page = usePage();
    const { auth, dev } = page.props || {};
    const { post, processing } = useForm();

    const switchRole = (userId) => {
        post('/dev/mock-auth/switch', { user_id: userId }, {
            preserveScroll: true,
        });
    };

    const logout = () => {
        post('/dev/mock-auth/logout', {}, {
            method: 'get',
            preserveScroll: true,
        });
    };

    if (!dev?.mock_users?.length) return null;

    return (
        <div className="flex flex-col gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="flex justify-between items-center mb-2">
                <h4 className="text-[10px] font-azeret text-neutral-500 uppercase tracking-widest">
                    Zero-Auth Debugger
                </h4>
                {auth?.user && (
                    <button 
                        onClick={logout}
                        className="text-[10px] text-red-400 hover:text-red-300 font-azeret uppercase tracking-tighter"
                    >
                        Reset
                    </button>
                )}
            </div>

            <div className="grid grid-cols-2 gap-2">
                {dev.mock_users.map((user) => (
                    <button
                        key={user.id}
                        onClick={() => switchRole(user.id)}
                        disabled={processing || auth?.user?.id === user.id}
                        className={`text-[10px] py-2 px-3 rounded font-azeret transition-all text-left truncate
                            ${auth?.user?.id === user.id 
                                ? 'bg-[#FF6B00] text-white' 
                                : 'bg-white/5 text-neutral-400 hover:bg-white/10'
                            }
                            ${processing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                        `}
                    >
                        {user.role?.name.replace('_', ' ')}
                    </button>
                ))}
            </div>
            
            {auth?.user && (
                <div className="mt-2 text-[10px] font-azeret text-[#FF6B00] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6B00] rounded-full animate-pulse"></span>
                    ACTIVE: {auth.user.name}
                </div>
            )}
        </div>
    );
}
