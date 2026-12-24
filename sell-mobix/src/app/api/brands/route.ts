import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { brands as defaultBrands, deviceModels } from '@/lib/sellMobixData';

export const dynamic = 'force-dynamic';

let brandsCache: any[] = [...defaultBrands];

async function getPersistedBrands() {
  try {
    const db = await getDatabase();
    const col = db.collection('brands');
    const count = await col.countDocuments();
    if (count === 0 && defaultBrands.length > 0) {
      await col.insertMany(defaultBrands.map((b) => ({ ...b })));
    }
    const dbItems = await col.find({}).toArray();
    if (dbItems && dbItems.length > 0) {
      brandsCache = dbItems.map(({ _id, ...rest }: any) => rest);
    }
  } catch (e) {
    console.warn('Mongo brands GET fallback:', e);
  }
  return brandsCache;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const search = searchParams.get('search')?.toLowerCase().trim();
    const includeInactive = searchParams.get('all') === 'true';

    let list = await getPersistedBrands();
    let filtered = includeInactive ? list : list.filter((b) => b.active !== false);

    if (categoryId && categoryId !== 'all') {
      filtered = filtered.filter((b) => b.categoryId === categoryId);
    }
    if (search) {
      filtered = filtered.filter(
        (b) => b.name.toLowerCase().includes(search) || (b.slug && b.slug.toLowerCase().includes(search))
      );
    }

    const enriched = filtered.map((b) => {
      const matchingModels = deviceModels.filter(
        (m) => m.brandId === b.id && (!b.categoryId || b.categoryId === 'all' || m.categoryId === b.categoryId) && m.active
      );
      return { ...b, modelCount: matchingModels.length || b.modelCount || 0 };
    });

    return NextResponse.json({
      success: true,
      brands: enriched,
      total: enriched.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to fetch brands' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newBrand = {
      id: body.id || `brand-${Date.now()}`,
      name: String(body.name || '').trim(),
      categoryId: body.categoryId || 'cat-smartphone',
      slug: body.slug || String(body.name || '').toLowerCase().replace(/\s+/g, '-'),
      logo: body.logo || '',
      alt: body.alt || body.name || '',
      modelCount: Number(body.modelCount) || 0,
      active: body.active !== false,
    };
    if (!newBrand.name) {
      return NextResponse.json({ success: false, message: 'Brand name is required' }, { status: 400 });
    }
    await getPersistedBrands();
    brandsCache = [...brandsCache.filter((b) => b.id !== newBrand.id), newBrand];
    try {
      const db = await getDatabase();
      await db.collection('brands').updateOne({ id: newBrand.id }, { $set: newBrand }, { upsert: true });
    } catch {}
    return NextResponse.json({ success: true, brand: newBrand });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to save brand' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = String(body.id || '').trim();
    if (!id) return NextResponse.json({ success: false, message: 'id is required' }, { status: 400 });

    const updates = { ...body };
    delete updates._id;
    await getPersistedBrands();
    brandsCache = brandsCache.map((b) => (b.id === id ? { ...b, ...updates } : b));
    try {
      const db = await getDatabase();
      await db.collection('brands').updateOne({ id }, { $set: updates }, { upsert: true });
    } catch {}
    return NextResponse.json({ success: true, id, updates });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to update brand' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id')?.trim();
    if (!id) return NextResponse.json({ success: false, message: 'id is required' }, { status: 400 });
    brandsCache = brandsCache.filter((b) => b.id !== id);
    try {
      const db = await getDatabase();
      await db.collection('brands').deleteOne({ id });
    } catch {}
    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to delete brand' }, { status: 500 });
  }
}
