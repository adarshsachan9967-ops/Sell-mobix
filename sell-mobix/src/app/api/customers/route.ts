import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { getLocalUsers, updateUser } from '@/lib/userStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const map = new Map<string, any>();

    // 1. Load local registered users
    try {
      const localUsers = getLocalUsers();
      for (const u of localUsers) {
        const phone = (u.phone || '').replace(/\D/g, '').slice(-10);
        if (!phone) continue;
        map.set(phone, {
          id: u.id || `cust-${phone}`,
          name: u.name || `Sell Mobix User ${phone.slice(-4)}`,
          phone,
          email: u.email || `${phone}@sellmobix.in`,
          city: (u as any).city || 'India',
          pinCode: (u as any).pinCode || '401107',
          totalOrders: 0,
          totalValue: 0,
          joinedAt: u.createdAt || new Date().toISOString(),
          status: (u as any).status || 'active',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80',
        });
      }
    } catch {}

    // 2. Load registered users & orders from MongoDB
    try {
      const db = await getDatabase();
      const dbCustomers = await db.collection('customers').find({}).toArray();
      for (const u of dbCustomers) {
        const phone = String(u.phone || '').replace(/\D/g, '').slice(-10);
        if (!phone) continue;
        const existing = map.get(phone);
        map.set(phone, {
          id: u.id || existing?.id || `cust-${phone}`,
          name: u.name || existing?.name || 'Customer',
          phone,
          email: u.email || existing?.email || `${phone}@sellmobix.in`,
          city: u.city || existing?.city || 'India',
          pinCode: u.pinCode || existing?.pinCode || '401107',
          totalOrders: existing?.totalOrders || 0,
          totalValue: existing?.totalValue || 0,
          joinedAt: u.createdAt || existing?.joinedAt || new Date().toISOString(),
          status: u.status || existing?.status || 'active',
          avatar: existing?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80',
        });
      }

      const dbOrders = await db.collection('orders').find({}).toArray();
      for (const o of dbOrders) {
        const phone = String(o.customerPhone || o.phone || '').replace(/\D/g, '').slice(-10);
        if (!phone) continue;
        const amt = Number(o.finalPrice ?? o.quotedPrice ?? o.estimatedPrice ?? o.amount ?? 0) || 0;
        const existing = map.get(phone);
        if (existing) {
          existing.totalOrders += 1;
          existing.totalValue += amt;
          if (o.city && existing.city === 'India') existing.city = o.city;
          if (o.pinCode) existing.pinCode = o.pinCode;
        } else {
          map.set(phone, {
            id: `cust-${phone}`,
            name: o.customerName || 'Customer',
            phone,
            email: o.customerEmail || `${phone}@sellmobix.in`,
            city: o.city || 'India',
            pinCode: o.pinCode || '401107',
            totalOrders: 1,
            totalValue: amt,
            joinedAt: o.createdAt || new Date().toISOString(),
            status: 'active',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80',
          });
        }
      }
    } catch (err) {
      console.warn('Mongo customers GET fallback:', err);
    }

    const customers = Array.from(map.values()).sort(
      (a, b) => new Date(b.joinedAt || 0).getTime() - new Date(a.joinedAt || 0).getTime()
    );

    return NextResponse.json({
      success: true,
      customers,
      total: customers.length,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const phone = String(body.phone || '').replace(/\D/g, '').slice(-10);
    const id = String(body.id || '').trim();

    if (!phone && !id) {
      return NextResponse.json({ success: false, message: 'phone or id is required' }, { status: 400 });
    }

    const updates: Record<string, any> = {};
    if (body.name !== undefined) updates.name = String(body.name).trim();
    if (body.email !== undefined) updates.email = String(body.email).trim().toLowerCase();
    if (body.city !== undefined) updates.city = String(body.city).trim();
    if (body.pinCode !== undefined) updates.pinCode = String(body.pinCode).trim();
    if (body.status !== undefined) updates.status = body.status;

    if (phone) {
      await updateUser(phone, updates).catch(() => {});
    }

    try {
      const db = await getDatabase();
      const filter = phone ? { phone } : { id };
      await db.collection('customers').updateOne(filter, { $set: updates }, { upsert: true });
    } catch {}

    return NextResponse.json({ success: true, updates });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Update failed' }, { status: 500 });
  }
}
