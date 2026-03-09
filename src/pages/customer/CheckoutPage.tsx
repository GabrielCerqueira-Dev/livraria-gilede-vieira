import React from 'react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

export default function CheckoutPage({ onBack, darkMode }: any) {
  const { cart, cartCount } = useCart();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className={`min-h-screen p-8 transition-colors duration-300 ${darkMode ? 'bg-[#1e1b2e] text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-2xl mx-auto">
        <button onClick={onBack} className="text-purple-600 font-bold mb-8 flex items-center gap-2 hover:underline">
          <ArrowLeft size={20} /> Voltar para a Vitrine
        </button>

        <div className={`p-8 rounded-3xl shadow-xl ${darkMode ? 'bg-[#2a2740] border border-[#3d3557]' : 'bg-white border border-white'}`}>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <ShoppingBag size={24} className="text-purple-600" /> Seu Resumo ({cartCount})
          </h2>
          
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center py-10 italic">O seu carrinho está vazio no momento.</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className={`flex justify-between border-b pb-4 ${darkMode ? 'border-[#3d3557]' : 'border-gray-100'}`}>
                  <div className="flex flex-col">
                    <span className="font-medium">{item.title}</span>
                    <span className="text-xs text-gray-400 italic">Qtd: {item.quantity}</span>
                  </div>
                  <span className="font-bold">R$ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="text-2xl font-bold text-right pt-6 text-purple-600">
                Total: R$ {total.toFixed(2)}
              </div>
              <button className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold mt-6 shadow-lg hover:bg-green-600 transition-transform active:scale-95">
                Confirmar via WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}