import type { Metadata } from "next";
import "@/styles/globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export const metadata: Metadata = {
  title: "Barari RE — CRM",
  description: "Premium Real Estate CRM for Dubai's elite property market. Manage leads, deals, properties, and client communications in one powerful platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-content">
            <TopBar />
            <main className="page-body">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
