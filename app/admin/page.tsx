'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Check, Search, Shield, ChefHat } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { MenuItem, Category, Restaurant } from '@/lib/types';
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(price);

const emptyForm = {
  name: '',
  description: '',
  price: '',
  image_url: '',
  category_id: '',
  restaurant_id: '',
  is_vegan: false,
  is_halal: false,
  is_featured: false,
  is_available: true,
};

export default function AdminPage() {
  const { user, profile } = useAuth();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchData = async () => {
    const [itemsRes, catsRes, restsRes] = await Promise.all([
      supabase
        .from('menu_items')
        .select('*, restaurant:restaurants(name), category:categories(name, slug)')
        .order('created_at', { ascending: false }),
      supabase.from('categories').select('*').eq('is_active', true).order('display_order'),
      supabase.from('restaurants').select('*').eq('is_active', true),
    ]);
    setItems(itemsRes.data ?? []);
    setCategories(catsRes.data ?? []);
    setRestaurants(restsRes.data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm(emptyForm);
    setError('');
    setShowForm(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({
      name: item.name,
      description: item.description ?? '',
      price: String(item.price),
      image_url: item.image_url ?? '',
      category_id: item.category_id ?? '',
      restaurant_id: item.restaurant_id ?? '',
      is_vegan: item.is_vegan,
      is_halal: item.is_halal,
      is_featured: item.is_featured,
      is_available: item.is_available,
    });
    setError('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditItem(null);
    setForm(emptyForm);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    const payload = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      image_url: form.image_url,
      category_id: form.category_id || null,
      restaurant_id: form.restaurant_id || null,
      is_vegan: form.is_vegan,
      is_halal: form.is_halal,
      is_featured: form.is_featured,
      is_available: form.is_available,
    };

    try {
      if (editItem) {
        const { error } = await supabase.from('menu_items').update(payload).eq('id', editItem.id);
        if (error) throw error;
        setSuccessMsg('Menu item updated!');
      } else {
        const { error } = await supabase.from('menu_items').insert(payload);
        if (error) throw error;
        setSuccessMsg('Menu item added!');
      }
      await fetchData();
      closeForm();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to save item');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('menu_items').delete().eq('id', id);
    if (!error) {
      setItems(prev => prev.filter(i => i.id !== id));
      setSuccessMsg('Item deleted.');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
    setDeleteId(null);
  };

  const filtered = items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
        <div className="text-center">
          <Shield className="w-20 h-20 text-stone-200 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-stone-700 mb-3">Sign in required</h2>
          <Link href="/auth/login" className="inline-flex px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition-colors text-sm">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-stone-900 to-stone-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black">Admin Panel</h1>
              <p className="text-stone-400 text-sm">Manage LagosEats menu</p>
            </div>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors text-sm shadow-lg"
          >
            <Plus className="w-4 h-4" /> Add Menu Item
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {successMsg && (
          <div className="mb-5 p-4 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm font-semibold flex items-center gap-2 animate-scale-in">
            <Check className="w-4 h-4" /> {successMsg}
          </div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Items', value: items.length, color: 'text-orange-600' },
            { label: 'Featured', value: items.filter(i => i.is_featured).length, color: 'text-amber-600' },
            { label: 'Vegan Options', value: items.filter(i => i.is_vegan).length, color: 'text-green-600' },
            { label: 'Categories', value: categories.length, color: 'text-blue-600' },
          ].map((stat, i) => (
            <div key={stat.label} className={`bg-white rounded-2xl p-5 shadow-sm border border-stone-100 hover:shadow-md transition-shadow duration-300 animate-fade-up stagger-${i + 1}`}>
              <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-stone-500 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
          <div className="p-5 border-b border-stone-100 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-bold text-stone-900">Menu Items</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search items..."
                className="pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-700 placeholder-stone-400 focus:outline-none focus:border-orange-400 w-56"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-stone-50 text-stone-500">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold">Item</th>
                    <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Category</th>
                    <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Restaurant</th>
                    <th className="text-right px-4 py-3 font-semibold">Price</th>
                    <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Flags</th>
                    <th className="text-right px-5 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {filtered.map(item => (
                    <tr key={item.id} className="hover:bg-stone-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={`${item.image_url}&w=80&h=80&fit=crop`}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-stone-900 line-clamp-1">{item.name}</p>
                            {!item.is_available && <span className="text-xs text-red-500">Unavailable</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-stone-500 hidden sm:table-cell">
                        {(item.category as any)?.name ?? '-'}
                      </td>
                      <td className="px-4 py-3 text-stone-500 hidden md:table-cell">
                        {(item.restaurant as any)?.name ?? '-'}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-orange-600">
                        {formatPrice(item.price)}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <div className="flex gap-1">
                          {item.is_featured && <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full font-semibold">Featured</span>}
                          {item.is_vegan && <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-semibold">Vegan</span>}
                          {item.is_halal && <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full font-semibold">Halal</span>}
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(item)}
                            className="p-1.5 rounded-lg text-stone-400 hover:text-orange-500 hover:bg-orange-50 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          {deleteId === item.id ? (
                            <div className="flex items-center gap-1">
                              <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded-lg text-white bg-red-500 hover:bg-red-600 transition-colors">
                                <Check className="w-4 h-4" />
                              </button>
                              <button onClick={() => setDeleteId(null)} className="p-1.5 rounded-lg text-stone-400 hover:bg-stone-100 transition-colors">
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteId(item.id)}
                              className="p-1.5 rounded-lg text-stone-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="p-12 text-center text-stone-400">No items found</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
              <h2 className="text-lg font-bold text-stone-900">
                {editItem ? 'Edit Menu Item' : 'Add New Menu Item'}
              </h2>
              <button onClick={closeForm} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-stone-100 transition-colors">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <form id="item-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Item Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                    placeholder="e.g. Jollof Rice"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Description</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    placeholder="Describe the dish..."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Price (NGN) *</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                    required
                    min="0"
                    step="50"
                    placeholder="3500"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Category</label>
                  <select
                    value={form.category_id}
                    onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select category</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Restaurant</label>
                  <select
                    value={form.restaurant_id}
                    onChange={e => setForm(f => ({ ...f, restaurant_id: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select restaurant</option>
                    {restaurants.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Image URL (Pexels)</label>
                  <input
                    type="url"
                    value={form.image_url}
                    onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))}
                    placeholder="https://images.pexels.com/photos/..."
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 text-sm focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                  {form.image_url && (
                    <img src={`${form.image_url}&w=200&h=120&fit=crop`} alt="Preview" className="mt-2 h-24 rounded-xl object-cover" />
                  )}
                </div>

                <div className="sm:col-span-2">
                  <p className="text-sm font-semibold text-stone-700 mb-3">Flags</p>
                  <div className="flex flex-wrap gap-4">
                    {[
                      { key: 'is_featured', label: 'Featured' },
                      { key: 'is_vegan', label: 'Vegan' },
                      { key: 'is_halal', label: 'Halal' },
                      { key: 'is_available', label: 'Available' },
                    ].map(flag => (
                      <label key={flag.key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form[flag.key as keyof typeof form] as boolean}
                          onChange={e => setForm(f => ({ ...f, [flag.key]: e.target.checked }))}
                          className="w-4 h-4 accent-orange-500 rounded"
                        />
                        <span className="text-sm text-stone-700">{flag.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </form>

            <div className="px-6 py-4 border-t border-stone-100 flex gap-3">
              <button
                type="button"
                onClick={closeForm}
                className="flex-1 py-3 bg-stone-100 text-stone-700 font-semibold rounded-xl hover:bg-stone-200 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="item-form"
                disabled={saving}
                className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-60 text-sm flex items-center justify-center gap-2"
              >
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : (editItem ? 'Save Changes' : 'Add Item')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
