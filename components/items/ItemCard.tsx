"use client";

interface ItemProps {
  item: {
    id: number;
    name: string;
    price: number;
    stock: number;
    isbn: string;
  }
}

export default function ItemCard({ item }: ItemProps) {
  
  const handleBuy = () => {
    const transactionPayload = {
      user_id: 1, 
      item_id: item.id,
      quantity: 1, 
      total: item.price * 1, 
      description: `Pembelian item: ${item.name}`,
      isbn: item.isbn 
    };

    console.log("Data Transaksi yang dikirim ke Backend:", transactionPayload);
    alert(`Berhasil memproses ${item.name}!`);
  };

  return (
    <div className="flex flex-col justify-between border border-gray-200 p-6 rounded-2xl shadow-sm bg-white hover:shadow-xl hover:border-pink-200 transition duration-300 group">
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-600 transition">{item.name}</h3>
        <p className="text-xs text-gray-400 mb-2 font-mono">ISBN: {item.isbn}</p>
      </div>
      
      <div className="mt-auto">
        <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-2">
          <p className="text-pink-600 font-extrabold text-2xl">
            Rp {item.price.toLocaleString("id-ID")}
          </p>
          <span className="text-xs bg-black text-white px-3 py-1.5 rounded-full font-bold tracking-wide">
            STOK: {item.stock}
          </span>
        </div>
        <button 
          onClick={handleBuy}
          className="w-full mt-5 bg-black text-white py-3 rounded-xl font-bold hover:bg-pink-600 transition duration-300 shadow-md"
        >
          BELI SEKARANG
        </button>
      </div>
    </div>
  );
}