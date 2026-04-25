'use client';

import { useState } from 'react';
import { X, Plus, Minus, ShoppingCart, Leaf, Star, Clock, Truck } from 'lucide-react';
import { MenuItem } from '@/lib/types';
import { useCart } from '@/lib/cart-context';

interface DishModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function DishModal({ item, onClose }: DishModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  if (!item) return null;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(price);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(item);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white w-full sm:max-w-lg sm:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl animate-slide-in-up sm:animate-scale-in max-h-[95vh] flex flex-col">
        {/* Image with appetizing treatment */}
        <div className="relative h-60 sm:h-72 flex-shrink-0 overflow-hidden">
          <img
            src={`${item.image_url}&w=800&h=500&fit=crop`}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          {/* Rich gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-200 shadow-lg btn-press"
          >
            <X className="w-5 h-5 text-stone-700" />
          </button>
          {/* Featured badge */}
          {item.is_featured && (
            <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-orange-500/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-fade-in">
              <Star className="w-3.5 h-3.5 fill-white" />
              Featured
            </div>
          )}
          {/* Price overlay on image */}
          <div className="absolute bottom-4 left-4 animate-fade-up">
            <span className="px-4 py-2 bg-white/95 backdrop-blur-sm text-orange-600 text-xl font-black rounded-xl shadow-lg">
              {formatPrice(item.price)}
            </span>
          </div>
          {/* Delivery info */}
          <div className="absolute bottom-4 right-4 flex gap-2 animate-fade-up stagger-2">
            <span className="flex items-center gap-1 px-2.5 py-1.5 bg-black/40 backdrop-blur-sm text-white text-xs font-semibold rounded-lg">
              <Clock className="w-3 h-3" /> 30 min
            </span>
            <span className="flex items-center gap-1 px-2.5 py-1.5 bg-black/40 backdrop-blur-sm text-white text-xs font-semibold rounded-lg">
              <Truck className="w-3 h-3" /> Free
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-2xl font-black text-stone-900 leading-tight">{item.name}</h2>
          </div>

          {item.restaurant && (
            <p className="text-sm text-stone-500 mt-1.5 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {(item.restaurant as any).name}
            </p>
          )}

          {/* Dietary badges */}
          <div className="flex gap-2 mt-4">
            {item.is_vegan && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-xl text-xs font-bold border border-green-200">
                <Leaf className="w-3.5 h-3.5" />
                Vegan
              </span>
            )}
            {item.is_halal && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200">
                Halal
              </span>
            )}
          </div>

          <p className="text-stone-600 mt-5 leading-relaxed text-sm">{item.description}</p>
        </div>

        {/* Footer with quantity and add to cart */}
        <div className="px-6 py-5 border-t border-stone-100 flex items-center gap-4 bg-white">
          {/* Quantity control */}
          <div className="flex items-center gap-2 bg-stone-100 rounded-2xl p-1.5">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm hover:bg-stone-50 transition-all duration-200 btn-press disabled:opacity-40"
              disabled={quantity <= 1}
            >
              <Minus className="w-4 h-4 text-stone-700" />
            </button>
            <span className="w-8 text-center font-black text-stone-900 text-lg">{quantity}</span>
            <button
              onClick={() => setQuantity(q => q + 1)}
              className="w-10 h-10 bg-orange-500 text-white rounded-xl flex items-center justify-center hover:bg-orange-600 transition-all duration-200 btn-press shadow-sm shadow-orange-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-orange-500 text-white font-bold rounded-2xl hover:bg-orange-600 transition-all duration-200 shadow-xl shadow-orange-200 btn-press text-sm"
          >
            <ShoppingCart className="w-5 h-5" />
            Add {quantity > 1 ? `${quantity} items` : 'to cart'} &middot; {formatPrice(item.price * quantity)}
          </button>
        </div>
      </div>
    </div>
  );
}
