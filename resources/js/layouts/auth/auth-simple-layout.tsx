import SideBranding from '@/layouts/auth/components/side-branding';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
}: AuthLayoutProps) {
    return (
        <div className="relative z-10 flex h-full  min-h-svh">

           <SideBranding />

            <main className="flex-1 flex items-center justify-center px-6 py-10 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
