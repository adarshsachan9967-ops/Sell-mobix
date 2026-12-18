import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/mongodb';

export interface PlatformIntegrations {
  zegoAppId: string;
  zegoServerSecret: string;
  zegoIvrCallerId: string;
  enableMaskedCalling: boolean;
  googleMapsApiKey: string;
  enableLiveTracking: boolean;
  updatedAt: string;
}

const DEFAULT_SETTINGS: PlatformIntegrations = {
  zegoAppId: '',
  zegoServerSecret: '',
  zegoIvrCallerId: '+91-80-4568-XXXX',
  enableMaskedCalling: true,
  googleMapsApiKey: '',
  enableLiveTracking: true,
  updatedAt: new Date().toISOString(),
};

let inMemorySettings: PlatformIntegrations = { ...DEFAULT_SETTINGS };

export async function GET() {
  try {
    const col = await getCollection<PlatformIntegrations & { key: string }>('platform_settings');
    const doc = await col.findOne({ key: 'integrations' });
    if (doc) {
      inMemorySettings = {
        zegoAppId: doc.zegoAppId || '',
        zegoServerSecret: doc.zegoServerSecret || '',
        zegoIvrCallerId: doc.zegoIvrCallerId || DEFAULT_SETTINGS.zegoIvrCallerId,
        enableMaskedCalling: doc.enableMaskedCalling ?? true,
        googleMapsApiKey: doc.googleMapsApiKey || '',
        enableLiveTracking: doc.enableLiveTracking ?? true,
        updatedAt: doc.updatedAt || new Date().toISOString(),
      };
    }
  } catch (e) {
    console.warn('Mongo settings GET fallback:', e);
  }

  return NextResponse.json({
    success: true,
    settings: inMemorySettings,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const updated: PlatformIntegrations = {
      zegoAppId: String(body.zegoAppId ?? inMemorySettings.zegoAppId).trim(),
      zegoServerSecret: String(body.zegoServerSecret ?? inMemorySettings.zegoServerSecret).trim(),
      zegoIvrCallerId: String(body.zegoIvrCallerId ?? inMemorySettings.zegoIvrCallerId).trim() || DEFAULT_SETTINGS.zegoIvrCallerId,
      enableMaskedCalling: body.enableMaskedCalling !== undefined ? Boolean(body.enableMaskedCalling) : inMemorySettings.enableMaskedCalling,
      googleMapsApiKey: String(body.googleMapsApiKey ?? inMemorySettings.googleMapsApiKey).trim(),
      enableLiveTracking: body.enableLiveTracking !== undefined ? Boolean(body.enableLiveTracking) : inMemorySettings.enableLiveTracking,
      updatedAt: new Date().toISOString(),
    };

    inMemorySettings = updated;

    try {
      const col = await getCollection<PlatformIntegrations & { key: string }>('platform_settings');
      await col.updateOne(
        { key: 'integrations' },
        { $set: { key: 'integrations', ...updated } },
        { upsert: true }
      );
    } catch (e) {
      console.warn('Mongo settings POST fallback:', e);
    }

    return NextResponse.json({
      success: true,
      message: 'Integration settings saved',
      settings: updated,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || 'Failed to save settings' },
      { status: 500 }
    );
  }
}
