import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { extractChangeOrderDetails } from '@/lib/ai';
import { saveOrder } from '@/lib/db';
import { ChangeOrder } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const from = formData.get('From') as string;
    const body = formData.get('Body') as string;

    if (!body) {
      return NextResponse.json({ error: 'No message body' }, { status: 400 });
    }

    const extraction = await extractChangeOrderDetails(body);

    const order: ChangeOrder = {
      id: uuidv4(),
      subName: from || 'Subcontractor',
      gcName: 'General Contractor', // Placeholder
      workDescription: extraction.work_description,
      laborHours: extraction.labor_hours || 0,
      materialCosts: extraction.material_costs || 0,
      totalEstimate: extraction.total_estimate || 
        ((extraction.labor_hours || 0) * 100 + (extraction.material_costs || 0)), // Mock logic
      status: 'pending_signature',
      createdAt: new Date().toISOString(),
    };

    await saveOrder(order);

    // Mocking Twilio response
    const signUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/sign/${order.id}`;
    const twilioResponse = `
      <Response>
        <Message>
          Change Order captured: ${order.workDescription} ($${order.totalEstimate.toFixed(2)}).
          Send this link to the GC for signature: ${signUrl}
        </Message>
      </Response>
    `;

    return new NextResponse(twilioResponse, {
      headers: { 'Content-Type': 'text/xml' },
    });
  } catch (error) {
    console.error('WhatsApp Webhook error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
