import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/mongodb';

export interface RiderTrackingRecord {
  orderId: string;
  orderNumber: string;
  riderId: string;
  riderName: string;
  riderPhone?: string;
  serviceType: 'repair' | 'pickup' | 'deliver';
  lat: number;
  lng: number;
  speedKmh: number;
  etaMinutes: number;
  scheduledSlot: string;
  status: 'en_route' | 'arrived' | 'delayed' | 'completed';
  isDelayed: boolean;
  delayMinutes: number;
  delayReason?: string;
  updatedAt: string;
}

const trackingMemory = new Map<string, RiderTrackingRecord>();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('orderId') || searchParams.get('orderNumber');

  try {
    const col = await getCollection<RiderTrackingRecord>('rider_tracking');
    if (orderId) {
      const doc = await col.findOne({ $or: [{ orderId }, { orderNumber: orderId }] });
      if (doc) {
        trackingMemory.set(doc.orderId, doc);
        return NextResponse.json({ success: true, tracking: doc });
      }
    } else {
      const docs = await col.find({}).sort({ updatedAt: -1 }).limit(50).toArray();
      if (docs.length > 0) {
        return NextResponse.json({ success: true, trackings: docs });
      }
    }
  } catch (e) {
    console.warn('Mongo tracking GET fallback:', e);
  }

  if (orderId) {
    const found =
      trackingMemory.get(orderId) ||
      Array.from(trackingMemory.values()).find((t) => t.orderNumber === orderId);
    return NextResponse.json({ success: true, tracking: found || null });
  }

  return NextResponse.json({
    success: true,
    trackings: Array.from(trackingMemory.values()),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderId = String(body.orderId || body.orderNumber || '').trim();
    if (!orderId) {
      return NextResponse.json({ success: false, message: 'orderId is required' }, { status: 400 });
    }

    const existing = trackingMemory.get(orderId);
    const isDelayed = Boolean(body.isDelayed ?? existing?.isDelayed ?? false);
    const delayMinutes = Number(body.delayMinutes ?? existing?.delayMinutes ?? (isDelayed ? 20 : 0));

    const record: RiderTrackingRecord = {
      orderId,
      orderNumber: String(body.orderNumber || existing?.orderNumber || orderId),
      riderId: String(body.riderId || existing?.riderId || 'rider-1'),
      riderName: String(body.riderName || existing?.riderName || 'SellMobix Rider'),
      riderPhone: body.riderPhone || existing?.riderPhone || '+91 98110 00000',
      serviceType: (body.serviceType || existing?.serviceType || 'pickup') as 'repair' | 'pickup' | 'deliver',
      lat: Number(body.lat ?? existing?.lat ?? 28.6139),
      lng: Number(body.lng ?? existing?.lng ?? 77.2090),
      speedKmh: Number(body.speedKmh ?? existing?.speedKmh ?? 28),
      etaMinutes: Number(body.etaMinutes ?? existing?.etaMinutes ?? 18),
      scheduledSlot: String(body.scheduledSlot || existing?.scheduledSlot || '10:00 AM - 01:00 PM'),
      status: (isDelayed ? 'delayed' : body.status || existing?.status || 'en_route') as RiderTrackingRecord['status'],
      isDelayed,
      delayMinutes,
      delayReason: body.delayReason || existing?.delayReason || (isDelayed ? 'Heavy traffic on route' : ''),
      updatedAt: new Date().toISOString(),
    };

    trackingMemory.set(orderId, record);

    try {
      const col = await getCollection<RiderTrackingRecord>('rider_tracking');
      await col.updateOne({ orderId }, { $set: record }, { upsert: true });
    } catch (e) {
      console.warn('Mongo tracking POST fallback:', e);
    }

    return NextResponse.json({
      success: true,
      tracking: record,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to update tracking' },
      { status: 500 }
    );
  }
}
