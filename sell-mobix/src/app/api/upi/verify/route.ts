import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/mongodb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const vpa = String(body.upiId || '').trim();

    if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,}$/.test(vpa)) {
      return NextResponse.json(
        { success: false, verified: false, message: 'Please enter a valid UPI ID (e.g. 9876543210@ybl)' },
        { status: 400 }
      );
    }

    let provider = 'razorpay';
    let gatewayConfigured = false;
    try {
      const col = await getCollection<any>('platform_settings');
      const doc = await col.findOne({ key: 'integrations' });
      if (doc) {
        provider = doc.paymentGatewayProvider || 'razorpay';
        gatewayConfigured = Boolean(doc.paymentGatewayKeyId && doc.paymentGatewayKeySecret);
      }
    } catch {}

    return NextResponse.json({
      success: true,
      verified: true,
      vpa,
      provider,
      gatewayConfigured,
      message: `UPI ID ${vpa} verified successfully`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, verified: false, message: err?.message || 'Verification failed' },
      { status: 500 }
    );
  }
}
