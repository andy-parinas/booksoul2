import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';
import SideBranding from '@/layouts/auth/components/side-branding';

export default function AuthSimpleLayout({
    children,
}: AuthLayoutProps) {
    return (
        <div className="relative z-10 flex h-full  min-h-svh">
            {/*<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">*/}

           <SideBranding />

            <main className="flex-1 flex items-center justify-center px-6 py-10 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
