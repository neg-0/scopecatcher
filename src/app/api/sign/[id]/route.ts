import { getOrder, saveOrder } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const order = await getOrder(params.id);

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    if (order.status === 'signed') {
      return NextResponse.json({ error: 'Already signed' }, { status: 400 });
    }

    const updatedOrder = {
      ...order,
      status: 'signed' as const,
      signedAt: new Date().toISOString(),
    };

    await saveOrder(updatedOrder);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Sign error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
