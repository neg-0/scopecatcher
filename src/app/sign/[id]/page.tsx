import { getOrder } from '@/lib/db';
import { notFound } from 'next/navigation';
import SignButton from './SignButton';

export default async function SignPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id);

  if (!order) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ScopeCatcher™</h1>
        <p className="text-sm text-gray-500 mb-6">Change Order Confirmation</p>

        <div className="space-y-4 mb-8">
          <div className="border-b pb-4">
            <h2 className="text-xs uppercase font-semibold text-gray-400 tracking-wider mb-1">Requested Work</h2>
            <p className="text-lg text-gray-800">{order.workDescription}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h2 className="text-xs uppercase font-semibold text-gray-400 tracking-wider mb-1">Labor (Est)</h2>
              <p className="text-gray-800">{order.laborHours || 0} hrs</p>
            </div>
            <div>
              <h2 className="text-xs uppercase font-semibold text-gray-400 tracking-wider mb-1">Materials (Est)</h2>
              <p className="text-gray-800">${(order.materialCosts || 0).toFixed(2)}</p>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h2 className="text-xs uppercase font-semibold text-blue-400 tracking-wider mb-1">Total Estimated Cost</h2>
            <p className="text-2xl font-black text-blue-700">${order.totalEstimate.toFixed(2)}</p>
          </div>
        </div>

        {order.status === 'signed' ? (
          <div className="bg-green-100 text-green-700 p-4 rounded-lg text-center font-bold">
            ✓ Signed on {new Date(order.signedAt!).toLocaleDateString()}
          </div>
        ) : (
          <SignButton orderId={order.id} />
        )}

        <p className="mt-8 text-[10px] text-gray-300 text-center italic">
          Signing confirms this extra work is authorized and billable outside the original contract.
        </p>
      </div>
    </div>
  );
}
