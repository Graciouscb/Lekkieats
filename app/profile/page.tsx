'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Phone, MapPin, Package, Clock, CircleCheck as CheckCircle, Circle as XCircle, Truck, ChefHat } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth-context';
import { Order } from '@/lib/types';
import Link from 'next/link';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(price);

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: 'Pending', color: 'text-amber-600 bg-amber-50', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'text-blue-600 bg-blue-50', icon: CheckCircle },
  preparing: { label: 'Preparing', color: 'text-orange-600 bg-orange-50', icon: ChefHat },
  out_for_delivery: { label: 'On the Way', color: 'text-green-600 bg-green-50', icon: Truck },
  delivered: { label: 'Delivered', color: 'text-green-700 bg-green-100', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'text-red-600 bg-red-50', icon: XCircle },
};

export default function ProfilePage() {
  const { user, profile, refreshProfile, signOut, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    if (!loading && !user) router.push('/auth/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setPhone(profile.phone || '');
      setAddress(profile.default_address || '');
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setOrders(data ?? []);
      setOrdersLoading(false);
    })();
  }, [user]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMsg('');
    const { error } = await supabase
      .from('user_profiles')
      .upsert({ id: user!.id, full_name: fullName, phone, default_address: address });
    if (!error) {
      await refreshProfile();
      setSaveMsg('Profile saved successfully!');
    }
    setSaving(false);
    setTimeout(() => setSaveMsg(''), 3000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="w-10 h-10 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-stone-900 to-stone-800 text-white py-10 px-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black">{profile?.full_name || 'My Account'}</h1>
            <p className="text-stone-400 text-sm mt-0.5">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-2xl p-1.5 shadow-sm border border-stone-100 w-fit">
          {(['profile', 'orders'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              {tab === 'orders' ? `Order History` : 'My Profile'}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-stone-900 mb-6">Profile Information</h2>
            <form onSubmit={saveProfile} className="space-y-5 max-w-lg">
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">Email</label>
                <input
                  type="text"
                  value={user.email ?? ''}
                  disabled
                  className="w-full px-4 py-3 bg-stone-100 border border-stone-200 rounded-xl text-stone-500 text-sm cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">Default Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3 w-5 h-5 text-stone-400" />
                  <textarea
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="Enter your delivery address"
                    rows={3}
                    className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all text-sm resize-none"
                  />
                </div>
              </div>
              {saveMsg && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm font-medium">
                  {saveMsg}
                </div>
              )}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-sm"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={signOut}
                  className="px-8 py-3 bg-stone-100 text-stone-700 font-bold rounded-xl hover:bg-stone-200 transition-colors text-sm"
                >
                  Sign Out
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {ordersLoading ? (
              <div className="text-center py-12">
                <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-12 text-center">
                <Package className="w-16 h-16 text-stone-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-stone-700 mb-2">No orders yet</h3>
                <p className="text-stone-400 mb-6">Your order history will appear here</p>
                <Link
                  href="/menu"
                  className="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition-colors text-sm"
                >
                  Browse Menu
                </Link>
              </div>
            ) : (
              orders.map(order => {
                const status = statusConfig[order.status] ?? statusConfig.pending;
                const StatusIcon = status.icon;
                return (
                  <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-stone-100 p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <p className="text-xs text-stone-400 mb-1">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                        <p className="text-sm text-stone-500">
                          {new Date(order.created_at).toLocaleDateString('en-NG', {
                            day: 'numeric', month: 'long', year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${status.color}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {status.label}
                      </div>
                    </div>
                    {order.order_items && (
                      <div className="space-y-1 mb-4">
                        {(order.order_items as any[]).map((item: any) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-stone-700">{item.item_name} &times; {item.quantity}</span>
                            <span className="text-stone-600 font-medium">{formatPrice(item.price_at_time * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                      <span className="text-sm text-stone-500">Total</span>
                      <span className="text-orange-600 font-bold text-lg">{formatPrice(order.total_amount)}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
