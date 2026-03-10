import { useState } from 'react';
import { ArrowLeft, Mail, Lock, Chrome, UserPlus, LogIn, User } from 'lucide-react';

export default function LoginPage({ onLogin, onBack, darkMode }: any) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');

  // A FUNÇÃO DEVE FICAR AQUI (Antes do return)
  const handleLoginSubmit = () => {
    if (email === 'livrariagiledevieira@gmail.com') {
      onLogin('admin'); 
    } else {
      onLogin('store'); 
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 ${darkMode ? 'bg-[#1e1b2e]' : 'bg-slate-50'}`}>
      <div className={`w-full max-w-md p-8 rounded-[2.5rem] shadow-2xl border transition-all ${darkMode ? 'bg-[#2a2740] border-[#3d3557]' : 'bg-white border-white'}`}>
        
        <button onClick={onBack} className="flex items-center gap-2 text-purple-600 font-bold mb-8 hover:underline transition-all">
          <ArrowLeft size={18} /> Voltar para a loja
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-500">
            {isRegistering ? 'Criar Nova Conta' : 'Bem-vindo de volta!'}
          </h2>
          <p className="text-gray-400 mt-2 italic font-medium">
            {isRegistering ? 'Preencha os dados para se cadastrar' : 'Acesse sua conta na Gilede Vieira'}
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          
          {isRegistering && (
            <div className="relative animate-in fade-in slide-in-from-top-2 duration-300">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Nome completo" 
                className={`w-full pl-12 pr-4 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-purple-500 transition-all ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557] text-white' : 'bg-slate-50 border-slate-100 text-gray-900'}`}
              />
            </div>
          )}

          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="email" 
              placeholder="Seu e-mail" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-purple-500 transition-all ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557] text-white' : 'bg-slate-50 border-slate-100 text-gray-900'}`}
            />
          </div>

          {/* SENHA */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="password" 
              placeholder="Sua senha" 
              className={`w-full pl-12 pr-4 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-purple-500 transition-all ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557] text-white' : 'bg-slate-50 border-slate-100 text-gray-900'}`}
            />
          </div>

          <button 
            onClick={handleLoginSubmit}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-black rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            {isRegistering ? <UserPlus size={20} /> : <LogIn size={20} />}
            {isRegistering ? 'CADASTRAR AGORA' : 'ENTRAR NO SITE'}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className={`w-full border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase italic font-black tracking-widest">
            <span className={`px-4 ${darkMode ? 'bg-[#2a2740] text-slate-500' : 'bg-white text-slate-400'}`}>Ou use sua conta</span>
          </div>
        </div>

        <button 
          className={`w-full py-4 flex items-center justify-center gap-3 rounded-2xl border-2 font-bold transition-all hover:bg-slate-50 dark:hover:bg-[#3d3557] active:scale-95 ${darkMode ? 'border-[#3d3557] text-white' : 'border-slate-100 text-gray-700'}`}
        >
          <Chrome className="text-red-500" size={20} />
          {isRegistering ? 'Cadastrar com Google' : 'Entrar com Google'}
        </button>

        <p className="text-center mt-8 text-sm italic text-gray-400 font-medium">
          {isRegistering ? 'Já possui uma conta?' : 'Ainda não tem conta?'} 
          <span 
            onClick={() => setIsRegistering(!isRegistering)}
            className="ml-2 text-purple-600 font-black cursor-pointer hover:underline uppercase text-xs"
          >
            {isRegistering ? 'Faça Login' : 'Cadastre-se aqui'}
          </span>
        </p>
      </div>
    </div>
  );
}