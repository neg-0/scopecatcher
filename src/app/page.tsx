import { getOrders } from '@/lib/db';
import Link from 'next/link';

export default async function Dashboard() {
  const orders = await getOrders();

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-blue-600 italic">ScopeCatcher™</h1>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1 underline decoration-blue-200">Revenue Recovery Dashboard</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 border border-gray-200 shadow-sm text-right">
            <span className="text-[10px] font-bold text-gray-400 block mb-1">UNBILLED REVENUE</span>
            <span className="text-2xl font-black text-gray-800 tracking-tighter">
              ${orders.filter(o => o.status !== 'signed').reduce((acc, curr) => acc + curr.totalEstimate, 0).toFixed(2)}
            </span>
          </div>
        </header>

        <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                <th className="p-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Work Description</th>
                <th className="p-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Estimated Value</th>
                <th className="p-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-20 text-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                        <span className="text-2xl">💬</span>
                      </div>
                      <p className="text-gray-400 font-medium">Waiting for your first WhatsApp capture...</p>
                      <p className="text-xs text-gray-300 mt-1">Send a voice or text update to log extra work.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-5 text-sm font-bold text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-5">
                      <span className="text-base font-bold text-gray-800 block mb-1">{order.workDescription}</span>
                      <Link href={`/sign/${order.id}`} className="text-[10px] font-black text-blue-500 hover:text-blue-700 underline tracking-tighter">
                        OPEN SIGNATURE PAGE
                      </Link>
                    </td>
                    <td className="p-5">
                      <span className="text-lg font-black text-gray-900 tracking-tight">${order.totalEstimate.toFixed(2)}</span>
                    </td>
                    <td className="p-5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                        order.status === 'signed' 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-orange-100 text-orange-700 border border-orange-200 shadow-sm'
                      }`}>
                        {order.status === 'signed' ? 'PAID / SIGNED' : 'PENDING APPROVAL'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

        <footer className="mt-12 text-center text-[10px] text-gray-300 font-bold uppercase tracking-[0.2em]">
          ScopeCatcher™ • Built for the Field • Powering Revenue Recovery
        </footer>
      </div>
    </div>
  );
}
