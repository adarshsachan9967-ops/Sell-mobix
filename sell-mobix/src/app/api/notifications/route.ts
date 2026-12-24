import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

interface AppNotification {
  id: string;
  title: string;
  body?: string;
  shortDetails?: string;
  type: string;
  targetRole: string;
  phone?: string;
  orderId?: string;
  orderNumber?: string;
  deviceName?: string;
  customerName?: string;
  price?: number;
  status?: string;
  timestamp: string;
  read: boolean;
}

const inMemoryNotifications: AppNotification[] = [];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const phone = searchParams.get('phone')?.trim();
    const role = searchParams.get('role')?.trim();

    let list: AppNotification[] = [...inMemoryNotifications];
    try {
      const db = await getDatabase();
      const dbDocs = await db
        .collection('notifications')
        .find({})
        .sort({ timestamp: -1 })
        .limit(80)
        .toArray();
      if (dbDocs && dbDocs.length > 0) {
        const merged = new Map<string, AppNotification>();
        for (const n of list) merged.set(n.id, n);
        for (const d of dbDocs) {
          const { _id, ...rest } = d as any;
          merged.set(rest.id, rest as AppNotification);
        }
        list = Array.from(merged.values()).sort(
          (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
      }
    } catch {}

    if (role && role !== 'all') {
      list = list.filter((n) => !n.targetRole || n.targetRole === 'all' || n.targetRole === role);
    }

    if (phone) {
      const cleanPhone = phone.replace(/\D/g, '').slice(-10);
      list = list.filter((n) => !n.phone || n.phone.includes(cleanPhone));
    }

    return NextResponse.json({
      success: true,
      notifications: list,
      unreadCount: list.filter((n) => !n.read).length,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    let body: any = {};
    try {
      body = await request.json();
    } catch {}

    if (body.action === 'mark_read') {
      const id = body.id;
      const target = inMemoryNotifications.find((n) => n.id === id);
      if (target) target.read = true;
      try {
        const db = await getDatabase();
        await db.collection('notifications').updateOne({ id }, { $set: { read: true } });
      } catch {}
      return NextResponse.json({ success: true, message: 'Notification marked as read' });
    }

    if (body.action === 'mark_all_read') {
      inMemoryNotifications.forEach((n) => { n.read = true; });
      try {
        const db = await getDatabase();
        await db.collection('notifications').updateMany({}, { $set: { read: true } });
      } catch {}
      return NextResponse.json({ success: true, message: 'All notifications marked as read' });
    }

    const newNotif: AppNotification = {
      id: body.id || `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title: body.title || 'Sell Mobix Alert',
      body: body.body || body.shortDetails || body.message || '',
      shortDetails: body.shortDetails || body.body || body.message || '',
      type: body.type || 'general',
      targetRole: body.targetRole || 'all',
      phone: body.phone || body.customerPhone,
      orderId: body.orderId,
      orderNumber: body.orderNumber,
      deviceName: body.deviceName,
      customerName: body.customerName,
      price: body.price,
      status: body.status,
      timestamp: body.timestamp || new Date().toISOString(),
      read: false,
    };

    inMemoryNotifications.unshift(newNotif);
    if (inMemoryNotifications.length > 100) inMemoryNotifications.length = 100;

    try {
      const db = await getDatabase();
      await db.collection('notifications').insertOne({ ...newNotif });
    } catch {}

    return NextResponse.json({
      success: true,
      notification: newNotif,
      message: 'Notification dispatched successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to dispatch notification' },
      { status: 500 }
    );
  }
}
