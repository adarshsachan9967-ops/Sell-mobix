import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

const DEFAULT_REPAIR_ISSUES = [
  { id: 'rep-001', category: 'Smartphones', title: 'Screen Replacement', description: 'Cracked or broken display replacement with original quality screen', estimatedPrice: 2500, maxPrice: 8500, estimatedTime: '2-4 hours', warranty: '3 Months', icon: '📱', active: true, bookings: 142 },
  { id: 'rep-002', category: 'Smartphones', title: 'Battery Replacement', description: 'Original battery replacement for improved battery life and performance', estimatedPrice: 1200, maxPrice: 3500, estimatedTime: '1-2 hours', warranty: '6 Months', icon: '🔋', active: true, bookings: 98 },
  { id: 'rep-003', category: 'Smartphones', title: 'Charging Port Repair', description: 'Fix loose or non-functional charging port', estimatedPrice: 800, maxPrice: 2500, estimatedTime: '1-3 hours', warranty: '3 Months', icon: '🔌', active: true, bookings: 76 },
  { id: 'rep-004', category: 'Smartphones', title: 'Camera Repair', description: 'Fix blurry, black or non-functional front/rear camera', estimatedPrice: 1500, maxPrice: 5000, estimatedTime: '2-4 hours', warranty: '3 Months', icon: '📷', active: true, bookings: 54 },
  { id: 'rep-005', category: 'Smartphones', title: 'Speaker/Mic Repair', description: 'Fix distorted sound, no audio or microphone issues', estimatedPrice: 600, maxPrice: 2000, estimatedTime: '1-2 hours', warranty: '3 Months', icon: '🔊', active: true, bookings: 43 },
  { id: 'rep-006', category: 'Smartphones', title: 'Back Panel Replacement', description: 'Replace cracked or damaged back glass/panel', estimatedPrice: 1000, maxPrice: 4000, estimatedTime: '1-3 hours', warranty: '3 Months', icon: '🔲', active: true, bookings: 38 },
  { id: 'rep-007', category: 'Laptops', title: 'Screen Replacement', description: 'Replace cracked, flickering or dead laptop display', estimatedPrice: 5000, maxPrice: 18000, estimatedTime: '4-8 hours', warranty: '6 Months', icon: '💻', active: true, bookings: 45 },
  { id: 'rep-008', category: 'Laptops', title: 'Battery Replacement', description: 'Replace degraded laptop battery for better runtime', estimatedPrice: 2500, maxPrice: 8000, estimatedTime: '1-2 hours', warranty: '6 Months', icon: '🔋', active: true, bookings: 38 },
];

let issuesCache: any[] = [...DEFAULT_REPAIR_ISSUES];

async function getPersistedIssues() {
  try {
    const db = await getDatabase();
    const col = db.collection('repair_issues');
    const count = await col.countDocuments();
    if (count === 0) {
      await col.insertMany(DEFAULT_REPAIR_ISSUES.map((i) => ({ ...i })));
    }
    const dbItems = await col.find({}).toArray();
    if (dbItems && dbItems.length > 0) {
      issuesCache = dbItems.map(({ _id, ...rest }: any) => rest);
    }
  } catch (e) {
    console.warn('Mongo repair_issues fallback:', e);
  }
  return issuesCache;
}

export async function GET() {
  try {
    const issues = await getPersistedIssues();
    return NextResponse.json({ success: true, issues });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to fetch repair issues' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newIssue = {
      id: body.id || `rep-${Date.now()}`,
      category: body.category || 'Smartphones',
      title: String(body.title || '').trim(),
      description: body.description || '',
      estimatedPrice: Number(body.estimatedPrice) || 0,
      maxPrice: Number(body.maxPrice) || 0,
      estimatedTime: body.estimatedTime || '2-4 hours',
      warranty: body.warranty || '3 Months',
      icon: body.icon || '🔧',
      active: body.active !== false,
      bookings: Number(body.bookings) || 0,
    };
    if (!newIssue.title) {
      return NextResponse.json({ success: false, message: 'Title is required' }, { status: 400 });
    }
    await getPersistedIssues();
    issuesCache = [...issuesCache.filter((i) => i.id !== newIssue.id), newIssue];
    try {
      const db = await getDatabase();
      await db.collection('repair_issues').updateOne({ id: newIssue.id }, { $set: newIssue }, { upsert: true });
    } catch {}
    return NextResponse.json({ success: true, issue: newIssue });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to save issue' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = String(body.id || '').trim();
    if (!id) return NextResponse.json({ success: false, message: 'id is required' }, { status: 400 });
    const updates = { ...body };
    delete updates._id;
    await getPersistedIssues();
    issuesCache = issuesCache.map((i) => (i.id === id ? { ...i, ...updates } : i));
    try {
      const db = await getDatabase();
      await db.collection('repair_issues').updateOne({ id }, { $set: updates }, { upsert: true });
    } catch {}
    return NextResponse.json({ success: true, id, updates });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to update issue' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id')?.trim();
    if (!id) return NextResponse.json({ success: false, message: 'id is required' }, { status: 400 });
    issuesCache = issuesCache.filter((i) => i.id !== id);
    try {
      const db = await getDatabase();
      await db.collection('repair_issues').deleteOne({ id });
    } catch {}
    return NextResponse.json({ success: true, id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || 'Failed to delete issue' }, { status: 500 });
  }
}
