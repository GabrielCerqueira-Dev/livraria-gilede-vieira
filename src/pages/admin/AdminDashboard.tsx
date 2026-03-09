import React, { useState } from 'react';
import { LogOut, Plus, ShoppingBag, RefreshCw, DollarSign, Star, Rocket, Trash2 } from 'lucide-react';
import AdminOrders from './AdminOrders';
import AdminMLSync from './AdminMLSync';
import AdminFinance from './AdminFinance';

export default function AdminDashboard({ books, setBooks, onLogout }: any) {
  const [adminTab, setAdminTab] = useState<'books' | 'orders' | 'sync' | 'finance'>('books');
  
  const [newBook, setNewBook] = useState({ 
    title: '', author: '', description: '', category: 'Autoajuda', 
    type: 'destaque', 
    year: '', isbn: '', price: '', stock: '', image: '', amazonId: '', mlId: '' 
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewBook({ ...newBook, image: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    const bookToAdd = { 
      ...newBook, 
      id: Math.random().toString(), 
      price: Number(newBook.price), 
      stock: Number(newBook.stock) 
    };
    setBooks([...books, bookToAdd]);
    setNewBook({ title: '', author: '', description: '', category: 'Autoajuda', type: 'destaque', year: '', isbn: '', price: '', stock: '', image: '', amazonId: '', mlId: '' });
    alert("Livro cadastrado com sucesso!");
  };

  const handleDeleteBook = (id: string) => {
    if(window.confirm("Tem certeza que deseja excluir este livro?")) {
      setBooks(books.filter((b: any) => b.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Lateral */}
      <aside className="w-64 bg-[#1e1b2e] text-white p-6 hidden md:block border-r border-white/10">
        <h2 className="text-xl font-bold mb-8 text-purple-400">Admin Gilede</h2>
        <nav className="space-y-2">
          <button onClick={() => setAdminTab('books')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${adminTab === 'books' ? 'bg-purple-600 shadow-lg' : 'hover:bg-white/10'}`}>
            <Plus size={18}/> Gerenciar Livros
          </button>
          <button onClick={() => setAdminTab('orders')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${adminTab === 'orders' ? 'bg-purple-600 shadow-lg' : 'hover:bg-white/10'}`}>
            <ShoppingBag size={18}/> Ver Pedidos
          </button>
          <button onClick={() => setAdminTab('sync')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${adminTab === 'sync' ? 'bg-purple-600 shadow-lg' : 'hover:bg-white/10'}`}>
            <RefreshCw size={18}/> Hub Central
          </button>
          <button onClick={() => setAdminTab('finance')} className={`flex items-center gap-3 w-full p-3 rounded-xl transition ${adminTab === 'finance' ? 'bg-purple-600 shadow-lg' : 'hover:bg-white/10'}`}>
            <DollarSign size={18}/> Financeiro
          </button>
        </nav>
        
        <button onClick={onLogout} className="flex items-center gap-2 text-red-400 mt-12 p-3 w-full rounded-xl hover:bg-red-500/10 transition">
          <LogOut size={18}/> Sair
        </button>
      </aside>
      
      {/* Conteúdo Principal */}
      <main className="flex-1 p-8 overflow-y-auto">
        {adminTab === 'books' && (
          <div className="space-y-10">
            {/* FORMULÁRIO DE CADASTRO */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-purple-100 max-w-4xl">
              <h1 className="text-2xl font-bold mb-6 text-gray-800">Novo Cadastro</h1>
              <form onSubmit={handleAddBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Título" className="p-3 border rounded-xl" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} required />
                <input type="text" placeholder="Autor" className="p-3 border rounded-xl" value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} required />
                <textarea placeholder="Descrição" className="p-3 border rounded-xl md:col-span-2 h-24" value={newBook.description} onChange={e => setNewBook({...newBook, description: e.target.value})} />
                
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Categoria</label>
                  <select className="p-3 border rounded-xl bg-white" value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})}>
                    {["Autoajuda", "Romance", "Suspense", "Evangélico", "Didático", "Ficção Científica", "Fantasia", "Biografia"].map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Exibir na Home em:</label>
                  <select className="p-3 border rounded-xl bg-white" value={newBook.type} onChange={e => setNewBook({...newBook, type: e.target.value})}>
                    <option value="destaque">⭐ Destaques</option>
                    <option value="lancamento">🚀 Lançamentos</option>
                  </select>
                </div>

                <input type="number" placeholder="Ano" className="p-3 border rounded-xl" value={newBook.year} onChange={e => setNewBook({...newBook, year: e.target.value})} />
                <input type="text" placeholder="ISBN" className="p-3 border rounded-xl" value={newBook.isbn} onChange={e => setNewBook({...newBook, isbn: e.target.value})} />
                
                <div className="flex gap-2">
                   <input type="number" placeholder="Preço" className="w-1/2 p-3 border rounded-xl" value={newBook.price} onChange={e => setNewBook({...newBook, price: e.target.value})} required />
                   <input type="number" placeholder="Estoque" className="w-1/2 p-3 border rounded-xl" value={newBook.stock} onChange={e => setNewBook({...newBook, stock: e.target.value})} required />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400">Capa do Livro:</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="p-1 border border-dashed rounded-xl text-xs" />
                </div>
                
                <button className="md:col-span-2 bg-purple-600 text-white p-4 rounded-xl font-bold shadow-lg mt-4 hover:bg-purple-700 transition">
                  Salvar Livro
                </button>
              </form>
            </div>

            {/* LISTA DE GERENCIAMENTO (PARA EXCLUIR) */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-w-4xl">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Livros Cadastrados ({books.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-gray-400 text-sm border-b">
                      <th className="py-3 px-2">Livro</th>
                      <th className="px-2">Tipo</th>
                      <th className="px-2">Preço</th>
                      <th className="px-2 text-center">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book: any) => (
                      <tr key={book.id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-2 font-medium">{book.title}</td>
                        <td className="px-2">
                          <span className={`text-[9px] px-2 py-1 rounded-full font-bold uppercase ${book.type === 'lancamento' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
                            {book.type === 'lancamento' ? '🚀 Lançamento' : '⭐ Destaque'}
                          </span>
                        </td>
                        <td className="px-2 font-bold text-gray-600">R$ {Number(book.price).toFixed(2)}</td>
                        <td className="px-2 text-center">
                          <button 
                            onClick={() => handleDeleteBook(book.id)} 
                            className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                            title="Excluir livro"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {adminTab === 'orders' && <AdminOrders />}
        {adminTab === 'sync' && <AdminMLSync books={books} />}
        {adminTab === 'finance' && <AdminFinance books={books} />}
      </main>
    </div>
  );
}