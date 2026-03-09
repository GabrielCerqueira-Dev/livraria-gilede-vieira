import { ShoppingBag, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react';

// Simulação de pedidos vindos de diferentes fontes
const MOCK_ORDERS = [
  { id: '101', customer: 'João Silva', total: 42.90, status: 'pending', platform: 'Mercado Livre', date: '05/03/2026' },
  { id: '102', customer: 'Maria Oliveira', total: 55.00, status: 'shipped', platform: 'Site Oficial', date: '04/03/2026' },
  { id: '103', customer: 'Pedro Santos', total: 38.90, status: 'delivered', platform: 'Amazon', date: '03/03/2026' },
];

export default function AdminOrders() {
  const getStatusColor = (status: string) => {
    if (status === 'pending') return 'bg-orange-100 text-orange-600';
    if (status === 'shipped') return 'bg-blue-100 text-blue-600';
    return 'bg-green-100 text-green-600';
  };

  const getPlatformBadge = (platform: string) => {
    if (platform === 'Mercado Livre') return 'border-blue-500 text-blue-500';
    if (platform === 'Amazon') return 'border-orange-500 text-orange-500';
    return 'border-purple-500 text-purple-500';
  };

  return (
    <div className="p-8 bg-white rounded-3xl shadow-sm border border-purple-100">
      <h2 className="text-2xl font-bold mb-8 text-gray-800 flex items-center gap-2">
        <ShoppingBag className="text-purple-600" /> Gestão de Vendas Multicanal
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 text-sm uppercase tracking-wider border-b">
              <th className="pb-4 px-4">ID / Data</th>
              <th className="pb-4 px-4">Cliente</th>
              <th className="pb-4 px-4">Plataforma</th>
              <th className="pb-4 px-4">Valor</th>
              <th className="pb-4 px-4">Status</th>
              <th className="pb-4 px-4 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {MOCK_ORDERS.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition">
                <td className="py-4 px-4">
                  <p className="font-bold text-gray-800">#{order.id}</p>
                  <p className="text-xs text-gray-400">{order.date}</p>
                </td>
                <td className="py-4 px-4 font-medium">{order.customer}</td>
                <td className="py-4 px-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded border ${getPlatformBadge(order.platform)}`}>
                    {order.platform}
                  </span>
                </td>
                <td className="py-4 px-4 font-bold text-purple-600">R$ {order.total.toFixed(2)}</td>
                <td className="py-4 px-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(order.status)}`}>
                    {order.status === 'pending' ? 'Pendente' : order.status === 'shipped' ? 'Enviado' : 'Entregue'}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <button className="p-2 hover:bg-purple-100 rounded-lg text-purple-600 transition">
                    <Truck size={18} />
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