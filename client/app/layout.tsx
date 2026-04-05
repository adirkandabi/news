import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jpost - חדשות",
  description: "אתר חדשות Jpost",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 antialiased">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold tracking-tight text-blue-700">
              Jpost
            </a>
            <span className="text-sm text-gray-500">חדשות עדכניות</span>
          </div>
        </header>
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
          {children}
        </main>
        <footer className="bg-white border-t border-gray-200 mt-8">
          <div className="max-w-5xl mx-auto px-4 py-4 text-sm text-gray-400 text-center">
            © {new Date().getFullYear()} Jpost
          </div>
        </footer>
      </body>
    </html>
  );
}
