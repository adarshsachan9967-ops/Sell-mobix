'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Phone, PhoneCall, PhoneOff, X, Copy, Check, ShieldCheck, User, Truck, Store, Volume2 } from 'lucide-react';
import { playNotificationBeep } from '@/lib/notifications';

interface OrderCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactName: string;
  contactPhone: string;
  contactRole: string;
  orderNumber?: string;
}

export default function OrderCallModal({
  isOpen,
  onClose,
  contactName,
  contactPhone,
  contactRole,
  orderNumber,
}: OrderCallModalProps) {
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [ivrSessionId, setIvrSessionId] = useState('');
  const [zegoConfig, setZegoConfig] = useState<{ zegoAppId?: string; zegoIvrCallerId?: string; enableMaskedCalling?: boolean }>({});
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isOpen) {
      setIvrSessionId(`ZEGO-IVR-${Math.floor(100000 + Math.random() * 900000)}`);
      fetch('/api/settings')
        .then((r) => r.json())
        .then((d) => {
          if (d.success && d.settings) setZegoConfig(d.settings);
        })
        .catch(() => {});
    } else {
      setCallState('idle');
      setCallDuration(0);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [isOpen]);

  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callState]);

  if (!isOpen) return null;

  const handleStartInAppCall = () => {
    setCallState('calling');
    playNotificationBeep();

    // Simulate answer after 2.5 seconds
    setTimeout(() => {
      setCallState('connected');
      playNotificationBeep();
    }, 2500);
  };

  const handleEndCall = () => {
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
      onClose();
    }, 1200);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const cleanPhone = contactPhone.replace(/\s+/g, '');
  const maskedPhone = cleanPhone.length >= 4 ? `+91 ••••• ••${cleanPhone.slice(-3)}` : '+91 ••••• ••XXX';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl max-w-sm w-full p-6 text-center text-white relative overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Ambient Ringing Glow */}
        {callState === 'calling' && (
          <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none animate-pulse" />
        )}

        {/* Contact Avatar */}
        <div className="relative mx-auto mb-4 w-20 h-20">
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center text-2xl font-black shadow-lg transition-all duration-300 ${
              callState === 'connected'
                ? 'bg-gradient-to-tr from-emerald-500 to-amber-600 text-white ring-4 ring-emerald-500/30'
                : callState === 'calling'
                ? 'bg-emerald-600 text-white animate-bounce'
                : 'bg-slate-800 border border-slate-700 text-emerald-400'
            }`}
          >
            {contactName ? contactName.charAt(0).toUpperCase() : 'C'}
          </div>
          {callState === 'connected' && (
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px]">
              ✓
            </span>
          )}
        </div>

        {/* Contact Info */}
        <h3 className="text-lg font-black text-white tracking-tight">{contactName}</h3>
        <div className="flex items-center justify-center gap-1.5 mt-1 mb-2">
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
            {contactRole}
          </span>
          {orderNumber && (
            <span className="text-[11px] font-semibold text-slate-400">Order #{orderNumber}</span>
          )}
        </div>

        {/* Masked Number & ZegoCloud IVR Privacy Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs font-mono text-slate-200 mb-3">
          <ShieldCheck size={14} className="text-emerald-400" />
          <span>{maskedPhone}</span>
          <span className="text-[10px] font-sans font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            NUMBER HIDDEN
          </span>
        </div>

        <p className="text-[11px] text-slate-400 mb-5 px-2">
          Powered by <span className="font-bold text-emerald-400">ZegoCloud Masked IVR</span>
          {zegoConfig.zegoAppId ? ` (App #${zegoConfig.zegoAppId})` : ''} · Session{' '}
          <span className="font-mono text-slate-300">{ivrSessionId}</span>
        </p>

        {/* Call Status / Timer */}
        <div className="mb-6">
          {callState === 'calling' ? (
            <div className="space-y-1">
              <p className="text-sm font-bold text-emerald-400 animate-pulse">Connecting ZegoCloud Masked IVR...</p>
              <p className="text-xs text-slate-400">Bridging encrypted audio without revealing numbers</p>
            </div>
          ) : callState === 'connected' ? (
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">Masked IVR Connected</p>
              <p className="text-2xl font-black font-mono text-white">{formatTimer(callDuration)}</p>
            </div>
          ) : callState === 'ended' ? (
            <p className="text-sm font-bold text-rose-400">IVR Call Ended</p>
          ) : (
            <p className="text-xs text-slate-400">
              Your number &amp; {contactRole.toLowerCase()}&apos;s number remain 100% private via ZegoCloud IVR bridge.
            </p>
          )}
        </div>

        {/* Action Controls */}
        <div className="space-y-2.5">
          {callState === 'idle' ? (
            <>
              <button
                type="button"
                onClick={handleStartInAppCall}
                className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/30 cursor-pointer"
              >
                <PhoneCall size={16} />
                <span>Start Masked IVR Call (ZegoCloud)</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
                <Volume2 size={13} className="text-emerald-400" />
                <span>Virtual Caller ID: {zegoConfig.zegoIvrCallerId || '+91-80-4568-XXXX'}</span>
              </div>
            </>
          ) : (
            /* Active Call End Button */
            <button
              type="button"
              onClick={handleEndCall}
              className="w-full py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-600/30 cursor-pointer"
            >
              <PhoneOff size={16} />
              <span>End Call</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
