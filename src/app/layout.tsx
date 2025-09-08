import type { Metadata } from 'next';
import '@/app/globals.css';
import Header from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/context/auth-context';

export const metadata: Metadata = {
  title: 'CodeClash Arena',
  description: 'Compete, learn, and climb the leaderboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <Header />
          <main className="container mx-auto px-4 py-6">{children}</main>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
