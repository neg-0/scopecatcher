'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignButton({ orderId }: { orderId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSign = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sign/${orderId}`, {
        method: 'POST',
      });

      if (res.ok) {
        router.refresh();
      } else {
        alert('Failed to sign. Please try again.');
      }
    } catch (error) {
      console.error('Signing error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSign}
      disabled={loading}
      className={`w-full py-4 px-6 rounded-xl font-black text-xl tracking-tight transition-all active:scale-95 shadow-lg shadow-blue-500/20 ${
        loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
      }`}
    >
      {loading ? 'Processing...' : 'TAP HERE TO SIGN'}
    </button>
  );
}
