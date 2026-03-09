import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, Heart, Smartphone, Moon, Sun, User, Plus, Rocket, Star, Menu, X, HelpCircle, Info, ExternalLink, BookOpen, MessageCircle, Mail, MapPin, Instagram } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import imgRomance from '/categoria-romance.avif';
import imgAutoajuda from '/categoria-autoajuda.jpg';

// CONSTANTE CATEGORIES
const CATEGORIES = [
  {name: 'Romance', image: '/categoria-romance.avif'},
  {name: 'Suspense',image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500'},
  {name: 'Evangélico',image: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=500'},
  {name: 'Autoajuda',image: '/categoria-autoajuda.jpg'},
  {name: 'Ficção Científica',image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=500'},
  {name: 'Fantasia',image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=500'},
];

export default function HomePage({ 
  books, onGoToLogin, onGoToCheckout, onGoToFavorites, onGoToAbout,
  darkMode, setDarkMode, favorites, setFavorites 
}: any) {
  const { addToCart, cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const validFavoritesCount = favorites.filter((favId: string) => 
    books.some((book: any) => book.id === favId)
  ).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev: string[]) => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const BookCard = ({ book }: { book: any }) => (
    <div className={`p-4 rounded-3xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${darkMode ? 'bg-[#2a2740] border-[#3d3557]' : 'bg-white border-gray-100'}`}>
      <div className="aspect-[3/4] mb-4 overflow-hidden rounded-2xl bg-gray-50 relative">
        {book.image && <img src={book.image} alt={book.title} className="w-full h-full object-cover" />}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleFavorite(book.id); }}
          className={`absolute top-2 right-2 p-2 rounded-full transition shadow-md z-10 ${
            favorites.includes(book.id) ? 'bg-white text-pink-500' : 'text-gray-400 bg-white/80'
          }`}
        >
          <Heart size={18} fill={favorites.includes(book.id) ? "currentColor" : "none"} />
        </button>
      </div>
      <h4 className="font-bold line-clamp-1 italic">{book.title}</h4>
      <p className="text-xs text-gray-400 mb-4 italic">{book.author}</p>
      <div className="flex justify-between items-center mt-4 border-t pt-4 dark:border-[#3d3557]">
        <span className="text-lg font-bold text-purple-700 dark:text-purple-400">R$ {book.price.toFixed(2)}</span>
        <button onClick={() => addToCart(book)} className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-2 rounded-xl hover:scale-110 transition shadow-md">
          <Plus size={18} />
        </button>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-[#1e1b2e] text-white' : 'bg-white text-[#030213]'}`}>
      
      {/* HEADER */}
      <header className={`border-b sticky top-0 z-50 ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557]' : 'bg-white border-gray-100'}`}>
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 py-1 text-[10px] text-center font-bold text-white uppercase tracking-widest">
          Bem-vindo à Livraria Gilede Vieira
        </div>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
             <img src="/logo.jpg" alt="Logo" className="h-10 w-10 rounded-full object-cover border-2 border-purple-200" />
             <h1 className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-500 leading-none italic">
               Livraria Gilede Vieira
             </h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative" ref={menuRef}>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2 rounded-full transition ${darkMode ? 'hover:bg-[#3d3557]' : 'hover:bg-gray-100'}`}>
                {isMenuOpen ? <X size={24} className="text-pink-500" /> : <Menu size={24} className="text-purple-600" />}
              </button>
              {isMenuOpen && (
                <div className={`absolute right-0 mt-3 w-56 rounded-2xl shadow-2xl border z-[60] overflow-hidden ${darkMode ? 'bg-[#2a2740] border-[#3d3557]' : 'bg-white border-gray-100'}`}>
                  <div className="p-2 space-y-1">
                    <button onClick={() => { onGoToAbout(); setIsMenuOpen(false); }} className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition ${darkMode ? 'hover:bg-[#3d3557]' : 'hover:bg-purple-50 text-gray-700'}`}>
                      <Info size={18} className="text-pink-500" /> Sobre Nós
                    </button>
                    <button onClick={() => { onGoToLogin(); setIsMenuOpen(false); }} className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium transition ${darkMode ? 'hover:bg-[#3d3557]' : 'hover:bg-purple-50 text-gray-700'}`}>
                      <User size={18} className="text-purple-600" /> Painel Admin
                    </button>
                  </div>
                </div>
              )}
            </div>
            <button onClick={onGoToFavorites} className="relative p-2"><Heart size={22} className={validFavoritesCount > 0 ? "text-pink-500 fill-current" : "text-gray-400"} />{validFavoritesCount > 0 && <span className="absolute -top-1 -right-1 bg-gradient-to-t from-pink-600 to-pink-400 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">{validFavoritesCount}</span>}</button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2">{darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}</button>
            <button onClick={onGoToCheckout} className="relative p-2 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-[#3d3557] dark:to-[#2a2740] rounded-full text-purple-600 dark:text-purple-300 transition-transform active:scale-90 shadow-sm"><ShoppingCart size={22} />{cartCount > 0 && <span className="absolute -top-1 -right-1 bg-gradient-to-t from-purple-600 to-purple-400 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-sm">{cartCount}</span>}</button>
          </div>
        </div>
      </header>

      {/* CATEGORIAS */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className={`text-2xl font-bold mb-8 italic ${darkMode ? 'text-purple-300' : 'text-purple-800'}`}>Explore por Categoria</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <div key={cat.name} className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer border-2 border-transparent hover:border-pink-300 transition-all shadow-md">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end justify-center p-6 text-center">
                <span className="text-white font-bold text-lg leading-tight italic">{cat.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUTOS */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-20">
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-2 rounded-xl text-white shadow-lg"><Rocket size={24} /></div>
              <h2 className={`text-2xl font-black italic ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>Lançamentos</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {books.filter((b: any) => b.type === 'lancamento').map((book: any) => <BookCard key={book.id} book={book} />)}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-gradient-to-br from-orange-400 to-pink-500 p-2 rounded-xl text-white shadow-lg"><Star size={24} /></div>
              <h2 className={`text-2xl font-black italic ${darkMode ? 'text-orange-300' : 'text-orange-700'}`}>Destaques</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {books.filter((b: any) => b.type === 'destaque').map((book: any) => <BookCard key={book.id} book={book} />)}
            </div>
          </section>
      </main>

      {/* WHATSAPP */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className={`p-10 rounded-[3rem] text-center border-2 ${darkMode ? 'bg-[#2a2740] border-[#3d3557]' : 'bg-white border-purple-50 shadow-2xl'}`}>
          <div className="bg-gradient-to-r from-green-400 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg text-white"><MessageCircle size={32} /></div>
          <h3 className="text-3xl font-black mb-4 italic leading-tight">Não encontrou o que procura?</h3>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">Fale conosco e encontraremos o livro perfeito!</p>
          <a href="https://wa.me/5511985428782" target="_blank" className="inline-block bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black py-5 px-12 rounded-[2rem] hover:scale-105 transition-transform shadow-xl">Falar no WhatsApp</a>
        </div>
      </section>

      {/* FOOTER PREMIUM COM PALETA DE CORES DE FUNDO (GRADIENTE) */}
      <footer className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500"></div>
        <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-10 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
            <div className="space-y-6">
              <img src="/logo.jpg" alt="Logo" className="h-24 w-24 rounded-full mx-auto md:mx-0 border-4 border-white/30 shadow-2xl object-cover" />
              <div>
                <h2 className="text-3xl font-black italic tracking-tighter">Livraria Gilede</h2>
                <p className="text-white/80 text-sm italic mt-2 font-medium">Qualidade e amor em cada página.</p>
              </div>
              <div className="flex justify-center md:justify-start gap-4">
                <a href="https://www.instagram.com/cafe_com_gilede" target="_blank" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all"><Instagram size={20} /></a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-xl uppercase tracking-widest text-pink-200">Links Rápidos</h4>
              <ul className="space-y-3 text-white/90 text-sm font-medium italic">
                <li onClick={onGoToAbout} className="hover:text-pink-200 cursor-pointer transition-colors">Sobre Nós</li>
                <li className="hover:text-pink-200 cursor-pointer transition-colors">Perguntas Frequentes</li>
                <li className="hover:text-pink-200 cursor-pointer transition-colors font-bold">WhatsApp</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-xl uppercase tracking-widest text-pink-200">Categorias</h4>
              <ul className="space-y-3 text-white/90 text-sm font-medium italic">
                <li className="hover:text-pink-200 cursor-pointer transition-colors">Evangélicos</li>
                <li className="hover:text-pink-200 cursor-pointer transition-colors">Autoajuda</li>
                <li className="hover:text-pink-200 cursor-pointer transition-colors">Romance</li>
              </ul>
            </div>

            <div className="space-y-6 text-sm">
              <h4 className="font-bold text-xl uppercase tracking-widest text-pink-200">Contato</h4>
              <div className="space-y-4 font-medium italic">
                <p className="flex items-center justify-center md:justify-start gap-3"><Mail size={18} /><span>livrariagiledevieira@gmail.com</span></p>
                <p className="flex items-center justify-center md:justify-start gap-3"><MapPin size={18} /><span>São Paulo, SP</span></p>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/20 text-center text-white/60 text-[10px] italic tracking-widest uppercase">
            © 2026 Livraria Gilede Vieira. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}