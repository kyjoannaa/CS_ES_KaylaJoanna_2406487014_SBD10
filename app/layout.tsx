import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SBD E-Commerce",
  description: "Tugas Modul 10 Sistem Basis Data",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {/* navbar */}
        <nav className="bg-black text-white p-4 shadow-md border-b-4 border-pink-600">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-extrabold tracking-wider">
              NETLAB<span className="text-pink-500">STORE</span>
            </Link>
            <div className="flex gap-6 items-center">
              <Link href="/items" className="hover:text-pink-400 font-medium transition">Barang</Link>
              <Link href="/login" className="hover:text-pink-400 font-medium transition">Login</Link>
              <Link href="/register" className="bg-pink-600 text-white px-5 py-2 rounded-md font-bold hover:bg-pink-700 transition shadow-lg shadow-pink-600/30">
                Register
              </Link>
            </div>
          </div>
        </nav>

        {/*isi main page */}
        <div className="max-w-6xl mx-auto min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}