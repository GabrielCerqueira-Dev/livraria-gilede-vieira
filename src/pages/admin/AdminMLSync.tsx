// src/pages/admin/AdminMLSync.tsx
import { useState } from 'react';
import { RefreshCw, CheckCircle, AlertCircle, ShoppingBag } from 'lucide-react';

export default function AdminMLSync({ books }: any) {
  const [syncStatus, setSyncStatus] = useState<Record<string, string>>({});

  const handleSync = (bookId: string, platform: string) => {
    setSyncStatus(prev => ({ ...prev, [`${bookId}-${platform}`]: 'syncing' }));
    
    // Simulação de envio para API (Mercado Livre/Amazon)
    setTimeout(() => {
      setSyncStatus(prev => ({ ...prev, [`${bookId}-${platform}`]: 'success' }));
    }, 2000);
  };

  return (
    <div className="p-8 bg-white rounded-3xl shadow-sm border border-purple-100">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Sincronização de Plataformas</h2>
        <span className="text-sm bg-purple-100 text-purple-600 px-3 py-1 rounded-full font-bold">
          Conta: Livraria Gilede Vieira
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4">Livro</th>
              <th className="p-4">Estoque Atual</th>
              <th className="p-4 text-center">Mercado Livre</th>
              <th className="p-4 text-center">Amazon</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book: any) => (
              <tr key={book.id} className="border-t">
                <td className="p-4 font-medium">{book.title}</td>
                <td className="p-4 text-gray-500">{book.stock} un.</td>
                
                {/* Coluna Mercado Livre */}
                <td className="p-4 text-center">
                  <button 
                    onClick={() => handleSync(book.id, 'ml')}
                    className={`p-2 rounded-lg transition ${
                      syncStatus[`${book.id}-ml`] === 'success' ? 'text-green-500' : 'text-purple-600 hover:bg-purple-50'
                    }`}
                  >
                    {syncStatus[`${book.id}-ml`] === 'syncing' ? <RefreshCw className="animate-spin" /> : 
                     syncStatus[`${book.id}-ml`] === 'success' ? <CheckCircle /> : <ShoppingBag />}
                  </button>
                </td>

                {/* Coluna Amazon */}
                <td className="p-4 text-center">
                   <button 
                    onClick={() => handleSync(book.id, 'amazon')}
                    className={`p-2 rounded-lg transition ${
                      syncStatus[`${book.id}-amazon`] === 'success' ? 'text-green-500' : 'text-orange-500 hover:bg-orange-50'
                    }`}
                  >
                    {syncStatus[`${book.id}-amazon`] === 'syncing' ? <RefreshCw className="animate-spin" /> : 
                     syncStatus[`${book.id}-amazon`] === 'success' ? <CheckCircle /> : <ShoppingBag />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}