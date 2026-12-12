'use client';

import React from 'react';
import CustomerHeader from '@/components/CustomerHeader';
import CustomerFooter from '@/components/CustomerFooter';
import RepairWorkflow from '@/components/RepairWorkflow';

export default function RepairDevicePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <CustomerHeader />
      <RepairWorkflow />
      <CustomerFooter />
    </main>
  );
}
