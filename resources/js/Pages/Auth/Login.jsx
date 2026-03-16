import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 text-xs font-azeret uppercase tracking-widest text-green-400">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="text-[10px] font-azeret uppercase tracking-widest text-white/40">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-2 w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
                        autoComplete="username"
                        autoFocus
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    {errors.email && <div className="mt-2 text-xs text-red-400">{errors.email}</div>}
                </div>

                <div>
                    <label htmlFor="password" className="text-[10px] font-azeret uppercase tracking-widest text-white/40">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-2 w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    {errors.password && <div className="mt-2 text-xs text-red-400">{errors.password}</div>}
                </div>

                <label className="flex items-center gap-2 text-xs text-white/60 font-azeret uppercase tracking-widest">
                    <input
                        type="checkbox"
                        name="remember"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        className="h-4 w-4 rounded border-white/20 bg-black text-[#FF6B00] focus:ring-[#FF6B00]"
                    />
                    Remember me
                </label>

                <div className="flex items-center justify-between">
                    {canResetPassword ? (
                        <Link
                            href={route('password.request')}
                            className="text-xs font-azeret uppercase tracking-widest text-white/40 hover:text-white"
                        >
                            Forgot password
                        </Link>
                    ) : <span />}

                    <button
                        type="submit"
                        disabled={processing}
                        className="px-6 py-3 rounded-xl bg-[#FF6B00] text-white font-azeret text-xs uppercase tracking-widest"
                    >
                        {processing ? 'Signing in...' : 'Log in'}
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
