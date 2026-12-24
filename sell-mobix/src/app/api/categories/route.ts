import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { categories as defaultCategories } from '@/lib/sellMobixData';

export const dynamic = 'force-dynamic';

let categoriesCache: any[] = [...defaultCategories];

async function getPersistedCategories() {
  try {
    const db = await getDatabase();
    const col = db.collection('categories');
    const count = await col.countDocuments();
    if (count === 0 && defaultCategories.length > 0) {
      await col.insertMany(defaultCategories.map((c) => ({ ...c })));
    }
    const dbItems = await col.find({}).sort({ sortOrder: 1 }).toArray();
    if (dbItems && dbItems.length > 0) {
      categoriesCache = dbItems.map(({ _id, ...rest }: any) => rest);
    }
  } catch (e) {
    console.warn('Mongo categories GET fallback:', e);
  }
  return categoriesCache;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeInactive = searchParams.get('all') === 'true';
    const list = await getPersistedCategories();
    const filtered = includeInactive ? list : list.filter((c) => c.active !== false);
    return NextResponse.json({
      success: true,
      categories: filtered,
      total: filtered.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const list = await getPersistedCategories();
    const newCat = {
      id: body.id || `cat-${Date.now()}`,
      name: String(body.name || '').trim(),
      description: body.description || '',
      icon: body.icon || '📱',
      image: body.image || '',
      slug: body.slug || String(body.name || '').toLowerCase().replace(/\s+/g, '-'),
      alt: body.alt || body.name || '',
      brandCount: Number(body.brandCount) || 0,
      modelCount: Number(body.modelCount) || 0,
      active: body.active !== false,
      sortOrder: Number(body.sortOrder) || list.length + 1,
    };
    if (!newCat.name) {
      return NextResponse.json({ success: false, message: 'Category name is required' }, { status: 400 });
    }
    categoriesCache = [...categoriesCache.filter((c) => c.id !== newCat.id), newCat];
    try {
      const db = await getDatabase();
      await db.collection('categories').updateOne({ id: newCat.id }, { $set: newCat }, { upsert: true });
    } catch {}
    return NextResponse.json({ success: true, category: newCat });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to save category' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = String(body.id || '').trim();
    if (!id) return NextResponse.json({ success: false, message: 'id is required' }, { status: 400 });
    const updates = { ...body };
    delete updates._id;
    await getPersistedCategories();
    categoriesCache = categoriesCache.map((c) => (c.id === id ? { ...c, ...updates } : c));
    try {
      const db = await getDatabase();
      await db.collection('categories').updateOne({ id }, { $set: updates }, { upsert: true });
    } catch {}
    return NextResponse.json({ success: true, id, updates });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id')?.trim();
    if (!id) return NextResponse.json({ success: false, message: 'id is required' }, { status: 400 });
    categoriesCache = categoriesCache.filter((c) => c.id !== id);
    try {
      const db = await getDatabase();
      await db.collection('categories').deleteOne({ id });
    } catch {}
    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to delete category' }, { status: 500 });
  }
}
