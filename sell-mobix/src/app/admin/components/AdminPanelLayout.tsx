import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { AdminSection } from '../page';
import { LayoutDashboard, ShoppingBag, Tag, Globe, Package, Calculator, Users, Handshake, Truck, FileText, BarChart3, Settings, ChevronLeft, ChevronRight, Bell, Menu, X, CreditCard, Send, LogOut, Wrench, Warehouse, MessageSquare, Percent, RefreshCw, Camera, Aperture } from 'lucide-react';
import NotificationBell from '@/components/NotificationBell';

interface NavItem { id: AdminSection; icon: React.ElementType; label: string; badge?: string | number; badgeColor?: string; }
interface NavGroup { group: string; items: NavItem[]; }

interface Props { activeSection: AdminSection; onSectionChange: (s: AdminSection) => void; children: React.ReactNode; }

export default function AdminPanelLayout({ activeSection, onSectionChange, children }: Props) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderCount, setOrderCount] = useState<number>(0);
  const [rentalOrderCount, setRentalOrderCount] = useState<number>(0);
  const [partnerCount, setPartnerCount] = useState<number>(0);
  const [walletBadge, setWalletBadge] = useState<string>('₹0');
  const [supportCount, setSupportCount] = useState<number>(0);
  const [unreadNotifCount, setUnreadNotifCount] = useState<number>(0);
  const mainContentRef = useRef<HTMLElement>(null);

  // Auto-scroll main content area to top without resetting sidebar scroll position
  useEffect(() => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  useEffect(() => {
    const updateCounts = async () => {
      try {
        const [ordersRes, partnersRes, payoutsRes] = await Promise.all([
          fetch('/api/orders').then(r => r.json()).catch(() => null),
          fetch('/api/partners').then(r => r.json()).catch(() => null),
          fetch('/api/payouts').then(r => r.json()).catch(() => null),
        ]);

        const rawOrders = localStorage.getItem('sellmobix_orders_v1');
        const localOrdersList = rawOrders ? JSON.parse(rawOrders) : [];
        const serverOrdersList = ordersRes?.success && Array.isArray(ordersRes.orders) ? ordersRes.orders : [];
        const mergedMap = new Map<string, any>();
        if (Array.isArray(localOrdersList)) {
          localOrdersList.forEach((o: any) => { if (o && (o.id || o.orderNumber)) mergedMap.set(o.id || o.orderNumber, o); });
        }
        serverOrdersList.forEach((o: any) => {
          if (o && (o.id || o.orderNumber)) mergedMap.set(o.id || o.orderNumber, o);
        });
        const mergedOrders = Array.from(mergedMap.values());
        setOrderCount(mergedOrders.length);
        setRentalOrderCount(mergedOrders.filter((o: any) => o.type === 'rent' || o.orderType === 'Rent').length);

        let escrow = 0;
        if (partnersRes?.success && Array.isArray(partnersRes.partners)) {
          setPartnerCount(partnersRes.partners.length);
          escrow = partnersRes.partners.reduce((s: number, p: any) => s + Number(p.availableBalance || 0), 0);
        }

        let payoutSum = 0;
        if (payoutsRes?.success && Array.isArray(payoutsRes.payouts)) {
          payoutSum = payoutsRes.payouts.reduce((s: number, p: any) => s + Number(p.amount || 0), 0);
        }

        const totalFinance = escrow > 0 ? escrow : payoutSum;
        if (totalFinance >= 100000) {
          setWalletBadge(`₹${(totalFinance / 100000).toFixed(1)}L`);
        } else if (totalFinance >= 1000) {
          setWalletBadge(`₹${(totalFinance / 1000).toFixed(0)}K`);
        } else {
          setWalletBadge(`₹${totalFinance}`);
        }

        const rawTickets = localStorage.getItem('sellmobix_tickets_v1');
        if (rawTickets) {
          const list = JSON.parse(rawTickets);
          if (Array.isArray(list)) {
            const openTickets = list.filter((t: any) => t.status === 'open');
            setSupportCount(openTickets.length);
          }
        } else {
          setSupportCount(0);
        }
        const rawNotifs = localStorage.getItem('sellmobix_notifications_v1');
        if (rawNotifs) {
          const list = JSON.parse(rawNotifs);
          if (Array.isArray(list)) {
            const unread = list.filter((n: any) => !n.read && (n.targetRole === 'admin' || n.targetRole === 'all')).length;
            setUnreadNotifCount(unread);
          }
        } else {
          setUnreadNotifCount(0);
        }
      } catch {}
    };

    updateCounts();
    const countInterval = setInterval(updateCounts, 8000);
    window.addEventListener('sellmobix_orders_updated', updateCounts);
    window.addEventListener('sellmobix_rental_orders_updated', updateCounts);
    window.addEventListener('sellmobix_partner_orders_updated', updateCounts);
    window.addEventListener('sellmobix_partners_updated', updateCounts);
    window.addEventListener('sellmobix_tickets_updated', updateCounts);
    window.addEventListener('sellmobix_notification_updated', updateCounts);
    window.addEventListener('sellmobix_notification_received', updateCounts);
    window.addEventListener('storage', updateCounts);
    return () => {
      clearInterval(countInterval);
      window.removeEventListener('sellmobix_orders_updated', updateCounts);
      window.removeEventListener('sellmobix_rental_orders_updated', updateCounts);
      window.removeEventListener('sellmobix_partner_orders_updated', updateCounts);
      window.removeEventListener('sellmobix_partners_updated', updateCounts);
      window.removeEventListener('sellmobix_tickets_updated', updateCounts);
      window.removeEventListener('sellmobix_notification_updated', updateCounts);
      window.removeEventListener('sellmobix_notification_received', updateCounts);
      window.removeEventListener('storage', updateCounts);
    };
  }, []);

  const navGroups: NavGroup[] = [
    { group: 'Overview', items: [{ id: 'overview', icon: LayoutDashboard, label: 'Dashboard' }] },
    { group: 'Orders', items: [
      { id: 'orders', icon: ShoppingBag, label: 'All Orders', badge: orderCount, badgeColor: 'bg-red-500' },
    ]},
    { group: 'Catalog', items: [
      { id: 'categories', icon: Tag, label: 'Categories' },
      { id: 'brands', icon: Globe, label: 'Brands' },
      { id: 'models', icon: Package, label: 'Models' },
      { id: 'lenses', icon: Aperture, label: 'Camera Lenses', badge: 'Live', badgeColor: 'bg-emerald-600' },
      { id: 'refurbished', icon: RefreshCw, label: 'Refurbished Devices' },
      { id: 'rental_cameras', icon: Camera, label: 'Rental Cameras (Fleet)', badge: 'Pro', badgeColor: 'bg-rose-600' },
      { id: 'repair_issues', icon: Wrench, label: 'Repair Issues' },
      { id: 'pricing', icon: Calculator, label: 'Pricing Engine' },
    ]},
    { group: 'Inventory', items: [
      { id: 'inventory', icon: Warehouse, label: 'Inventory' },
    ]},
    { group: 'People', items: [
      { id: 'customers', icon: Users, label: 'Customers' },
      { id: 'partners', icon: Handshake, label: 'Partners', badge: partnerCount, badgeColor: 'bg-yellow-500' },
      { id: 'delivery', icon: Truck, label: 'Delivery Agents' },
    ]},
    { group: 'Finance', items: [
      { id: 'payouts', icon: CreditCard, label: 'Wallet & Payouts', badge: walletBadge, badgeColor: 'bg-emerald-500' },
      { id: 'coupons', icon: Percent, label: 'Coupons & Offers' },
    ]},
    { group: 'Support', items: [
      { id: 'support_tickets', icon: MessageSquare, label: 'Support Tickets', badge: supportCount > 0 ? supportCount : undefined, badgeColor: 'bg-red-500' },
    ]},
    { group: 'Content & Tools', items: [
      { id: 'cms', icon: FileText, label: 'CMS' },
      { id: 'reports', icon: BarChart3, label: 'Reports' },
      { id: 'notifications', icon: Bell, label: 'Notifications', badge: unreadNotifCount > 0 ? unreadNotifCount : undefined, badgeColor: 'bg-red-500' },
      { id: 'push_notifications', icon: Send, label: 'Push Notifications' },
      { id: 'settings', icon: Settings, label: 'Settings' },
    ]},
  ];

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sellmobix_admin_auth');
      localStorage.removeItem('sellmobix_admin_email');
      localStorage.removeItem('sellmobix_admin_logged_at');
      sessionStorage.clear();
    }
    router.replace('/admin/login');
  };

  const sectionLabel = (s: AdminSection): string => {
    const map: Partial<Record<AdminSection, string>> = {
      overview: 'Dashboard', push_notifications: 'Push Notifications', repair_issues: 'Repair Issues',
      support_tickets: 'Support Tickets', refurbished: 'Refurbished Devices', inventory: 'Inventory',
      coupons: 'Coupons & Offers', models: 'Device Models', rental_cameras: 'Rental Cameras (Fleet)',
    };
    return map[s] || s.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  const renderSidebarContent = () => (
    <>
      <div className={`flex items-center h-20 border-b border-white/10 flex-shrink-0 ${collapsed ? 'justify-center px-2' : 'px-3'}`}>
        {collapsed ? (
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 flex-shrink-0">
            <img src="/assets/images/app_logo.png" alt="SellMobix" className="w-full h-full object-contain" />
          </div>
        ) : (
          <div className="bg-white rounded-xl px-3 py-1.5 flex items-center justify-center w-full">
            <img src="/assets/images/app_logo.png" alt="SellMobix" className="h-10 w-auto max-w-full object-contain" />
          </div>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-hide">
        {navGroups.map((group) => (
          <div key={group.group} className="mb-1">
            {!collapsed && <p className="px-4 py-1.5 text-xs font-bold text-white/30 uppercase tracking-widest">{group.group}</p>}
            {group.items.map((item) => {
              const active = activeSection === item.id;
              return (
                <button key={item.id} onClick={() => { onSectionChange(item.id); setMobileOpen(false); }}
                  className={`w-full flex items-center mx-2 rounded-xl transition-all duration-150 mb-0.5 ${collapsed ? 'justify-center w-12 h-10 p-0' : 'gap-2.5 px-3 py-2.5'} ${active ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                  style={{ width: collapsed ? '3rem' : 'calc(100% - 1rem)' }}
                >
                  <item.icon size={17} className="flex-shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="text-sm font-medium flex-1 text-left truncate">{item.label}</span>
                      {item.badge !== undefined && (
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded-md text-white ${item.badgeColor || 'bg-primary'}`}>{item.badge}</span>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <div className={`border-t border-white/10 p-3 flex items-center flex-shrink-0 ${collapsed ? 'flex-col gap-2 justify-center' : 'gap-3'}`}>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white text-xs font-bold shadow-sm shadow-primary/40">V</div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Varun</p>
            <p className="text-xs text-white/40 truncate">Super Admin</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="text-white/40 hover:text-red-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors"
          title="Sign out of Admin Panel"
        >
          <LogOut size={16} />
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#f8f9fb] overflow-hidden font-sans">
      {/* Desktop sidebar */}
      <aside className={`relative flex-shrink-0 bg-[#0f1117] text-white flex flex-col transition-all duration-300 hidden md:flex ${collapsed ? 'w-16' : 'w-60'}`}>
        {renderSidebarContent()}
        <button onClick={() => setCollapsed(c => !c)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 hover:text-gray-800 z-10">
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-[#0f1117] text-white flex flex-col">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-4 lg:px-6 gap-4 flex-shrink-0">
          <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <Menu size={20} />
          </button>
          <div className="flex-1">
            <h1 className="text-base font-bold text-gray-900 capitalize">{sectionLabel(activeSection)}</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Live Notifications Bell with Audio */}
            <NotificationBell
              role="admin"
              onNavigateSection={(s) => onSectionChange(s as AdminSection)}
              onNavigateToOrder={() => onSectionChange('orders')}
            />
            <Link href="/" className="text-xs font-medium text-primary hover:underline">← Customer Site</Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 hover:text-red-600 hover:bg-red-50 border border-gray-200 transition-colors"
              title="Sign out of Admin Panel"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </header>
        <main ref={mainContentRef} className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
