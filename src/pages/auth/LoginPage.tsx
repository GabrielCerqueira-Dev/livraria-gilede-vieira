import React, { useState } from 'react';
import { ArrowLeft, Lock, Mail } from 'lucide-react';

export default function LoginPage({ onLogin, onBack, darkMode }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Credenciais conforme documentação técnica
    onLogin(email === 'livrariagiledevieira@gmail.com' && password === 'admin123' ? 'admin' : 'store');
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${darkMode ? 'bg-[#1e1b2e]' : 'bg-purple-50'}`}>
      <div className="w-full max-w-sm">
        {/* BOTÃO VOLTAR PARA A LOJA */}
        <button 
          onClick={onBack} 
          className={`flex items-center gap-2 mb-6 font-bold transition-colors ${darkMode ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-800'}`}
        >
          <ArrowLeft size={20} /> Voltar para a Loja
        </button>

        <form 
          onSubmit={handleSubmit} 
          className={`p-8 rounded-3xl shadow-2xl border ${darkMode ? 'bg-[#2a2740] border-[#3d3557] text-white' : 'bg-white border-white'}`}
        >
          <h2 className={`text-2xl font-bold mb-6 text-center ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>Acesso Restrito</h2>
          
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <input 
                type="email" 
                placeholder="E-mail" 
                className={`w-full p-3 pl-10 border rounded-xl outline-none transition ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557] focus:border-purple-500' : 'bg-gray-50 border-gray-200 focus:border-purple-400'}`}
                onChange={e => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="Senha" 
                className={`w-full p-3 pl-10 border rounded-xl outline-none transition ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557] focus:border-purple-500' : 'bg-gray-50 border-gray-200 focus:border-purple-400'}`}
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </div>
          </div>

          <button className="w-full bg-purple-600 text-white p-3 rounded-xl font-bold shadow-lg hover:bg-purple-700 transition mt-8">
            Entrar no Painel
          </button>
        </form>
      </div>
    </div>
  );
}