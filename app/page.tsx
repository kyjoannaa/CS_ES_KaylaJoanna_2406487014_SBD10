import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center p-8 text-center text-black">
      <h1 className="text-4xl font-extrabold mb-4">
        Selamat Datang di <span className="text-pink-600">Netlab Store</span>
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-2xl font-medium">
        Login atau register untuk memulai berbelanja.
      </p>
      <div className="flex gap-4">
        {}
        <Link 
          href="/login" 
          className="px-6 py-3 bg-pink-600 text-white rounded-lg shadow-lg shadow-pink-600/30 hover:bg-pink-700 font-bold transition"
        >
          Masuk ke Akun
        </Link>
        
        {}
        <Link 
          href="/items" 
          className="px-6 py-3 bg-black text-white rounded-lg shadow-md hover:bg-gray-800 font-bold transition"
        >
          Lihat Daftar Barang
        </Link>
      </div>
    </main>
  );
}