import React from 'react';
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

export default function FavoritesPage({ books, favorites, setFavorites, onBack, darkMode }: any) {
  const { addToCart } = useCart();
  const favoriteBooks = books.filter((book: any) => favorites.includes(book.id));

  return (
    <div className={`min-h-screen p-8 transition-colors ${darkMode ? 'bg-[#1e1b2e] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        <button onClick={onBack} className="text-purple-600 font-bold mb-8 flex items-center gap-2 hover:translate-x-[-5px] transition-transform">
          <ArrowLeft size={20} /> Voltar para a Loja
        </button>

        <div className="flex items-center gap-4 mb-12">
           <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-3 rounded-2xl text-white shadow-lg">
             <Heart size={28} fill="currentColor" />
           </div>
           <h2 className="text-4xl font-black italic">Meus Favoritos</h2>
        </div>

        {favoriteBooks.length === 0 ? (
          <div className="text-center py-32 bg-white dark:bg-[#2a2740] rounded-[3rem] shadow-inner border-2 border-dashed border-purple-200 dark:border-[#3d3557]">
            <p className="text-gray-400 text-xl italic font-medium">Sua lista de desejos está vazia... por enquanto! 📚</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {favoriteBooks.map((book: any) => (
              <div key={book.id} className={`p-5 rounded-[2rem] border-2 transition-all hover:shadow-2xl ${darkMode ? 'bg-[#2a2740] border-[#3d3557]' : 'bg-white border-purple-50'}`}>
                <div className="aspect-[3/4] mb-4 overflow-hidden rounded-2xl relative shadow-md">
                  {book.image && <img src={book.image} alt={book.title} className="w-full h-full object-cover" />}
                  <button 
                    onClick={() => setFavorites(favorites.filter((id:any) => id !== book.id))}
                    className="absolute top-2 right-2 p-2 bg-white text-pink-500 rounded-full shadow-lg hover:scale-110 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <h4 className="font-bold line-clamp-1 italic">{book.title}</h4>
                <div className="flex justify-between items-center mt-6">
                  <span className="font-black text-xl text-purple-700 dark:text-purple-400">R$ {book.price.toFixed(2)}</span>
                  <button onClick={() => addToCart(book)} className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-3 rounded-xl shadow-md">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}