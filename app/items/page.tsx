import ItemCard from "@/components/items/ItemCard";

const mockItems = [
  {
    id: 1,
    name: "Buku Saku Assembly x86 & AVR",
    price: 125000,
    stock: 15,
    isbn: "978-602-1111-22-3"
  },
  {
    id: 2,
    name: "Panduan Konfigurasi Cisco IOS Lanjut",
    price: 210000,
    stock: 8,
    isbn: "978-602-3333-44-5"
  },
  {
    id: 3,
    name: "Mastering Next.js & PostgreSQL",
    price: 185000,
    stock: 20,
    isbn: "978-602-5555-66-7"
  },
  {
    id: 4,
    name: "Metode Numerik & Optimasi Komputasi",
    price: 150000,
    stock: 5,
    isbn: "978-602-7777-88-9"
  }
];

export default function ItemsPage() {
  return (
    <main className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Katalog Barang</h1>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}