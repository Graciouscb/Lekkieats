'use client';

import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, totalPrice, totalItems } = useCart();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(price);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop with fade */}
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm animate-fade-in"
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar with smooth slide */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900">Your Cart</h2>
              <p className="text-xs text-stone-500">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-stone-100 transition-colors btn-press"
          >
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 animate-fade-in">
              <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-12 h-12 text-orange-200" />
              </div>
              <div>
                <p className="text-stone-700 font-bold text-lg">Your cart is empty</p>
                <p className="text-stone-400 text-sm mt-1">Add some delicious Nigerian food!</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="btn-press mt-2 px-6 py-3 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map((item, i) => (
              <div
                key={item.id}
                className={`flex gap-3 p-3 bg-stone-50 rounded-2xl group hover:bg-orange-50 transition-all duration-300 animate-fade-up stagger-${(i % 4) + 1}`}
              >
                <img
                  src={`${item.menuItem.image_url}&w=120&h=120&fit=crop`}
                  alt={item.menuItem.name}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0 shadow-sm"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-stone-900 text-sm leading-tight truncate">{item.menuItem.name}</p>
                  <p className="text-orange-600 font-bold text-sm mt-0.5">{formatPrice(item.menuItem.price)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 bg-white border border-stone-200 rounded-lg flex items-center justify-center hover:border-orange-300 hover:text-orange-500 transition-all duration-200 btn-press"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-black text-stone-900 w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 bg-orange-500 text-white rounded-lg flex items-center justify-center hover:bg-orange-600 transition-all duration-200 btn-press shadow-sm shadow-orange-200"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between flex-shrink-0">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-stone-300 hover:text-red-500 hover:bg-red-50 transition-all duration-200 btn-press"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <p className="text-sm font-black text-stone-900">
                    {formatPrice(item.menuItem.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-stone-100 space-y-3 bg-white">
            <div className="flex justify-between items-center">
              <span className="text-stone-500 text-sm">Delivery fee</span>
              <span className="text-green-600 text-sm font-bold">Free</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-stone-900 font-bold text-lg">Total</span>
              <span className="text-orange-600 font-black text-2xl">{formatPrice(totalPrice)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-4 bg-orange-500 text-white font-bold rounded-2xl hover:bg-orange-600 transition-all duration-200 shadow-xl shadow-orange-200 btn-press text-sm"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
