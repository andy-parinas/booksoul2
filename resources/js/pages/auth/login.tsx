import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AuthLayout from '@/layouts/auth-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import password, { request } from '@/routes/password';

const GoogleIcon = () => (
    <svg className="w-[18px] h-[18px] shrink-0" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
);

const GitHubIcon = () => (
    <svg className="w-[18px] h-[18px] shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
);

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
    flash?: { message: string } | null;
};

export default function Login({
    status,
    canResetPassword,
    canRegister,
    flash
}: Props) {
    return (
        <AuthLayout
            title="Log in to your account"
            description="Enter your email and password below to log in"
        >
            <div className="w-full max-w-[360px] animate-fade-up-2">
                {/* Mobile logo */}
                <div className="lg:hidden flex items-center gap-3 mb-10">
                    <div className="archetype-ring w-8 h-8 rounded-full p-[2px] flex-shrink-0">
                        <div className="bg-ink rounded-full w-full h-full flex items-center justify-center text-xs">📖</div>
                    </div>
                    <span className="font-display font-bold text-lg">BookSoul</span>
                </div>

                {/* Flash message */}
                {flash?.message && (
                    <div className="flex mb-5 items-center gap-2.5 bg-sage/[0.18] border border-sage/30 rounded-xl px-4 py-3 text-[#6BB89A] text-xs">
                        <span>✓</span>
                        <span>{flash.message}</span>
                    </div>
                )}

                {/* Eyebrow + heading */}
                <p className="flex items-center gap-2 text-[10px] tracking-[2.5px] uppercase text-amber mb-2">
                    <span className="block w-5 h-px bg-amber" />
                    <span>Welcome back</span>
                </p>
                <h1 className="font-display text-[34px] font-black leading-[1.1] text-parch mb-2">
                    Sign into your<br />
                    <em className="text-amber">BookSoul</em>
                </h1>
                {canRegister && (
                    <p className="text-dust text-sm mb-8 leading-relaxed">
                        New here?{" "}
                        <TextLink href={register.url()} className="text-amber hover:underline transition-colors">
                            Create a free account →
                        </TextLink>
                    </p>
                )}

                <Form
                    {...store.form()}
                    resetOnSuccess={["password"]}
                    className="space-y-4"
                >
                    {({ processing, errors }) => (
                        <>
                            {/* Email */}
                            <div>
                                <Label
                                    htmlFor="email"
                                    className="block text-[10px] uppercase tracking-[1px] text-dust mb-2"
                                >
                                    Email Address
                                </Label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dust text-sm pointer-events-none">
                                      ✉
                                    </span>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        className="peer w-full bg-white/[0.04] border border-white/[0.08] rounded-xl
                             text-parch text-sm pl-10 pr-4 py-3.5
                             placeholder-[#3A3630] caret-amber
                             focus:border-amber focus:bg-amber/[0.05]
                             focus:ring-2 focus:ring-amber/[0.12]
                             transition-all duration-200"
                                    />
                                </div>
                                <InputError message={errors.email} className="mt-1.5 text-[11px]" />
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center mb-2">
                                    <Label
                                        htmlFor="password"
                                        className="text-[10px] uppercase tracking-[1px] text-dust"
                                    >
                                        Password
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-dust text-xs hover:text-amber transition-colors duration-200"
                                            tabIndex={5}
                                        >
                                            Forgot password?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl
                                       text-parch text-sm pl-10 pr-12 py-3.5
                                       placeholder-[#3A3630] caret-amber
                                       focus:border-amber focus:bg-amber/[0.05]
                                       focus:ring-2 focus:ring-amber/[0.12]
                                       transition-all duration-200"
                                />
                                <InputError message={errors.password} className="mt-1.5 text-[11px]" />
                            </div>

                            {/* Remember me */}
                            <div className="flex items-center gap-2.5 pt-0.5">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-white/[0.14] bg-white/[0.04] data-[state=checked]:bg-amber data-[state=checked]:border-amber"
                                />
                                <Label htmlFor="remember" className="text-dust text-xs select-none cursor-pointer">
                                    Keep me signed in
                                </Label>
                            </div>

                            {/* Submit */}
                            <Button
                                type="submit"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                                className="relative w-full overflow-hidden rounded-xl
                                     bg-amber text-ink font-semibold text-sm py-3.5 mt-1
                                     hover:bg-amber/90 hover:-translate-y-px hover:shadow-amber
                                     active:translate-y-0
                                     disabled:opacity-60 disabled:cursor-not-allowed
                                     transition-all duration-200"
                            >
                                <span className="absolute inset-0 bg-gradient-to-br from-white/[0.14] to-transparent pointer-events-none" />
                                {processing && <Spinner />}
                                Sign In to BookSoul
                            </Button>
                        </>
                    )}
                </Form>


            </div>
        </AuthLayout>
    );
}
