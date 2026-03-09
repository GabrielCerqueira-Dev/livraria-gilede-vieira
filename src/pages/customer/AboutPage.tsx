import React from 'react';
import { BookOpen, Heart, Award, Truck, ArrowLeft, Instagram, Facebook, Smartphone, Mail, MapPin } from 'lucide-react';

export default function AboutPage({ onBack, darkMode }: any) {
  const imgLogo = "/logo.jpg"; 
  const imgLivraria = "/livraria-fisica.jpg"; 
  const imgGilede = "/gilede-foto.png";

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-[#1e1b2e] text-white' : 'bg-white text-[#030213]'}`}>
      
      {/* HEADER COM LOGO REAL */}
      <header className={`border-b sticky top-0 z-50 ${darkMode ? 'bg-[#1e1b2e] border-[#3d3557]' : 'bg-white border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-purple-600 font-bold hover:underline">
            <ArrowLeft size={20} /> Voltar
          </button>
          {/* Logo Centralizada no Header */}
          <img src={imgLogo} alt="Logo Gilede Vieira" className="h-12 md:h-16 object-contain" />
          <div className="w-20"></div> {/* Espaçador para equilíbrio visual */}
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-20 shadow-lg text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight italic">
            Sobre a Livraria Gilede Vieira
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
            Uma história de amor pelos livros e dedicação aos nossos leitores.
          </p>
        </div>
      </section>

      {/* HISTÓRIA COM FOTO REAL DA LOJA */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold text-purple-700 dark:text-purple-400 mb-6">Nossa História</h2>
            <div className={`space-y-6 text-lg leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              <p>
                A Livraria Gilede Vieira nasceu do sonho de compartilhar o amor pela leitura com pessoas de todas as idades. 
                O que começou com um desejo de menina, hoje se transformou em uma livraria completa, unindo o físico e o digital.
              </p>
              <p>
                Nossa missão é tornar a leitura acessível e acolhedora. Aqui, cada cliente é especial e cada livro tem uma história para contar.
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-[#3d3557] transform hover:rotate-2 transition-transform duration-500">
            {/* FOTO DA LIVRARIA FÍSICA */}
            <img
              src={imgLivraria}
              alt="Fachada da Livraria Gilede Vieira"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* EQUIPE COM FOTO REAL DA GILEDE */}
      <section className={`${darkMode ? 'bg-slate-800/50' : 'bg-purple-50'} py-20 text-center`}>
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-16">Quem Faz Acontecer</h2>
          <div className={`max-w-2xl mx-auto rounded-[3rem] p-10 border transition-all ${darkMode ? 'bg-[#2a2740] border-[#3d3557]' : 'bg-white border-slate-100 shadow-xl'}`}>
            <div className="w-48 h-48 rounded-full mx-auto mb-8 overflow-hidden ring-4 ring-purple-500 shadow-2xl">
              {/* FOTO DA GILEDE VIEIRA */}
              <img 
                src={imgGilede} 
                alt="Gilede Vieira" 
                className="w-full h-full object-cover scale-110" 
              />
            </div>
            <h3 className="text-2xl font-bold mb-1">Gilede Vieira</h3>
            <p className="text-pink-500 font-bold mb-6">Fundadora e Idealizadora</p>
            <p className={`text-lg italic leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              "Minha paixão por livros começou na infância e hoje tenho o privilégio de 
              compartilhar essa paixão com milhares de leitores. Cada livro vendido é uma 
              oportunidade de tocar corações e transformar vidas."
            </p>
          </div>
        </div>
      </section>

      {/* VALORES (ADAPTADOS COM A LOGO) */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-16 italic">Nossos Compromissos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-3xl mb-6 shadow-lg text-white">
                <Heart className="size-8" fill="currentColor" />
              </div>
              <h3 className="text-xl font-bold mb-3">Dedicação</h3>
              <p className="text-gray-400">Atendimento humanizado e carinho em cada pacote enviado.</p>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-500 rounded-3xl mb-6 shadow-lg text-white">
                <BookOpen className="size-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Qualidade</h3>
              <p className="text-gray-400">Seleção criteriosa dos melhores títulos e autores.</p>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-900 rounded-3xl mb-6 shadow-lg text-white">
                <Award className="size-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Confiança</h3>
              <p className="text-gray-400">Transparência total desde o pedido até a entrega.</p>
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-purple-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
           <img src={imgLogo} alt="Logo" className="h-20 brightness-200 contrast-200" />
           <p className="text-center opacity-70 italic max-w-md">Sua livraria de confiança, oferecendo os melhores livros com qualidade e dedicação.</p>
           <div className="flex gap-6">
             <a href="https://instagram.com/cafe_com_gilede" target="_blank"><Instagram className="hover:text-pink-400 transition" /></a>
             <a href="https://wa.me/5511985428782" target="_blank"><Smartphone className="hover:text-green-400 transition" /></a>
           </div>
           <p className="text-xs opacity-50 border-t border-white/10 pt-8 w-full text-center">© 2026 Livraria Gilede Vieira. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}