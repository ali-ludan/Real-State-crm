import type { Metadata } from 'next';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Digital World Real Estate CRM',
  description: 'Professional Real Estate CRM — Leads, Deals, Properties & More',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-content">
            <TopBar />
            <main className="page-body">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
