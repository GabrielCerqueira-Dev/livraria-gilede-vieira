import React from 'react';
import { DollarSign, TrendingUp, BarChart3, ArrowUpRight, ShoppingCart } from 'lucide-react';

export default function AdminFinance({ books }: any) {
  // Simulação de dados (Em um app real, viriam do banco de dados de pedidos)
  const stats = [
    { label: 'Faturamento Total', value: 'R$ 12.450,00', icon: <DollarSign />, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Vendas no Mês', value: '142', icon: <ShoppingCart />, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Ticket Médio', value: 'R$ 87,67', icon: <TrendingUp />, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  const platforms = [
    { name: 'Mercado Livre', sales: 85, revenue: 6200, color: 'bg-yellow-400' },
    { name: 'Amazon', sales: 32, revenue: 3100, color: 'bg-orange-500' },
    { name: 'Site Oficial', sales: 25, revenue: 3150, color: 'bg-purple-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <BarChart3 className="text-purple-600" /> Relatório Financeiro
      </h2>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Desempenho por Plataforma */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-lg mb-6 text-gray-700">Vendas por Canal</h3>
        <div className="space-y-6">
          {platforms.map((plat) => (
            <div key={plat.name} className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-600">{plat.name}</span>
                <span className="text-purple-600">R$ {plat.revenue.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div 
                  className={`${plat.color} h-full transition-all duration-1000`} 
                  style={{ width: `${(plat.revenue / 12450) * 100}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{plat.sales} pedidos concluídos</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}