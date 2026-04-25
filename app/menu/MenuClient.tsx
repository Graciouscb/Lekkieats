'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X, Star, Clock, Leaf, Truck, ChevronRight } from 'lucide-react';
import { MenuItem, Category, Restaurant } from '@/lib/types';
import DishModal from '@/components/DishModal';

interface MenuClientProps {
  items: MenuItem[];
  initialCategory?: string;
  categories: Category[];
  restaurants: Pick<Restaurant, 'id' | 'name'>[];
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(price);

export default function MenuClient({ items, categories, restaurants, initialCategory = 'all' }: MenuClientProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [priceMax, setPriceMax] = useState<number | null>(null);
  const [filterVegan, setFilterVegan] = useState(false);
  const [filterHalal, setFilterHalal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filtered = useMemo(() => {
    let result = [...items];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        i => i.name.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q)
      );
    }

    if (activeCategory !== 'all') {
      result = result.filter(i => (i.category as any)?.slug === activeCategory);
    }

    if (priceMax) result = result.filter(i => i.price <= priceMax);
    if (filterVegan) result = result.filter(i => i.is_vegan);
    if (filterHalal) result = result.filter(i => i.is_halal);

    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else result.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0));

    return result;
  }, [items, search, activeCategory, priceMax, filterVegan, filterHalal, sortBy]);

  const hasActiveFilters = filterVegan || filterHalal || priceMax !== null || activeCategory !== 'all';

  const clearFilters = () => {
    setFilterVegan(false);
    setFilterHalal(false);
    setPriceMax(null);
    setActiveCategory('all');
    setSearch('');
  };

  return (
    <>
      <div className="min-h-screen bg-orange-50">
        {/* Page header */}
        <div className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white py-10 px-4 overflow-hidden">
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `radial-gradient(circle at 20px 20px, white 1.5px, transparent 1.5px)`,
              backgroundSize: '44px 44px'
            }}
          />
          <div className="relative max-w-7xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-black mb-2">Browse Our Menu</h1>
            <p className="text-orange-100 text-lg">Discover authentic Nigerian flavours</p>

            {/* Search bar */}
            <div className="mt-6 flex gap-3 max-w-xl">
              <div className="flex-1 flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5 shadow-xl shadow-orange-900/10">
                <Search className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search for dishes..."
                  className="flex-1 text-stone-700 placeholder-stone-400 outline-none text-sm bg-transparent"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="text-stone-400 hover:text-stone-600 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`btn-press flex items-center gap-2 px-4 py-3 rounded-2xl font-semibold text-sm shadow-xl shadow-orange-900/10 transition-all duration-300 ${
                  hasActiveFilters
                    ? 'bg-stone-900 text-white'
                    : 'bg-white text-stone-700 hover:bg-stone-50'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
                {hasActiveFilters && (
                  <span className="badge-bounce w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {[filterVegan, filterHalal, priceMax !== null].filter(Boolean).length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Bottom wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
              <path d="M0 40L1440 40L1440 15C1200 35 960 0 720 15C480 30 240 5 0 20L0 40Z" fill="#fff7ed" />
            </svg>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Filter panel with smooth transition */}
          {showFilters && (
            <div className="bg-white rounded-3xl shadow-lg p-6 mb-6 border border-stone-100 animate-scale-in">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-stone-900 text-lg">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" /> Clear all
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {/* Dietary */}
                <div>
                  <p className="text-sm font-bold text-stone-700 mb-3">Dietary</p>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-xl hover:bg-green-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={filterVegan}
                        onChange={e => setFilterVegan(e.target.checked)}
                        className="w-4 h-4 accent-green-500 rounded"
                      />
                      <span className="flex items-center gap-1.5 text-sm text-stone-700 group-hover:text-green-600 font-medium">
                        <Leaf className="w-4 h-4 text-green-500" /> Vegan
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-xl hover:bg-emerald-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={filterHalal}
                        onChange={e => setFilterHalal(e.target.checked)}
                        className="w-4 h-4 accent-emerald-500 rounded"
                      />
                      <span className="text-sm text-stone-700 group-hover:text-emerald-600 font-medium">Halal Certified</span>
                    </label>
                  </div>
                </div>

                {/* Max Price */}
                <div>
                  <p className="text-sm font-bold text-stone-700 mb-3">
                    Max Price {priceMax ? `- ${formatPrice(priceMax)}` : ''}
                  </p>
                  <div className="space-y-1">
                    {[2000, 4000, 6000, null].map(price => (
                      <button
                        key={price ?? 'any'}
                        onClick={() => setPriceMax(price)}
                        className={`block w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-200 ${
                          priceMax === price
                            ? 'bg-orange-100 text-orange-700 font-bold shadow-sm'
                            : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        {price ? `Under ${formatPrice(price)}` : 'Any price'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <p className="text-sm font-bold text-stone-700 mb-3">Sort by</p>
                  <div className="space-y-1">
                    {[
                      { value: 'featured', label: 'Featured First' },
                      { value: 'price-asc', label: 'Price: Low to High' },
                      { value: 'price-desc', label: 'Price: High to Low' },
                    ].map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => setSortBy(opt.value as any)}
                        className={`block w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-200 ${
                          sortBy === opt.value
                            ? 'bg-orange-100 text-orange-700 font-bold shadow-sm'
                            : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-6 -mx-1 px-1">
            <button
              onClick={() => setActiveCategory('all')}
              className={`btn-press flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                  : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200 hover:border-orange-200'
              }`}
            >
              All Items
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`btn-press flex-shrink-0 flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.slug
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                    : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200 hover:border-orange-200'
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mb-5">
            <p className="text-stone-500 text-sm">
              <span className="font-bold text-stone-900">{filtered.length}</span> mouth-watering dishes
            </p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-orange-600 hover:text-orange-700 flex items-center gap-1 font-semibold btn-press"
              >
                <X className="w-3.5 h-3.5" /> Clear filters
              </button>
            )}
          </div>

          {/* Menu grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-orange-300" />
              </div>
              <h3 className="text-xl font-bold text-stone-700 mb-2">No dishes found</h3>
              <p className="text-stone-500 mb-6">Try adjusting your search or filters</p>
              <button
                onClick={clearFilters}
                className="btn-press px-6 py-3 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedDish(item)}
                  className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-100/50 transition-all duration-500 group text-left border border-stone-100 hover:border-orange-200 btn-press animate-fade-up stagger-${(i % 8) + 1}`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={`${item.image_url}&w=400&h=300&fit=crop`}
                      alt={item.name}
                      className="w-full h-full object-cover food-img"
                      loading="lazy"
                    />
                    {/* Appetizing gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    {item.is_featured && (
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-orange-500/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-md">
                        <Star className="w-3 h-3 fill-white" /> Hot
                      </div>
                    )}
                    <div className="absolute top-2.5 right-2.5 flex flex-col gap-1">
                      {item.is_vegan && (
                        <span className="px-2 py-0.5 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full flex items-center gap-0.5 shadow-sm">
                          <Leaf className="w-2.5 h-2.5" />
                        </span>
                      )}
                      {item.is_halal && (
                        <span className="px-2 py-0.5 bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full shadow-sm">
                          Halal
                        </span>
                      )}
                    </div>
                    {/* Hover add-to-cart pill */}
                    <div className="absolute bottom-2.5 right-2.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="px-3.5 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-full shadow-lg shadow-orange-500/30 flex items-center gap-1">
                        Add + <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                    {/* Price tag */}
                    <div className="absolute bottom-2.5 left-2.5">
                      <span className="px-2.5 py-1 bg-white/95 backdrop-blur-sm text-orange-600 text-xs font-black rounded-lg shadow-md">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-bold text-stone-900 text-sm leading-tight group-hover:text-orange-600 transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    {item.restaurant && (
                      <p className="text-stone-400 text-xs mt-0.5 flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        {(item.restaurant as any).name}
                      </p>
                    )}
                    <p className="text-stone-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-3 mt-2.5 text-xs text-stone-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> 30 min
                      </span>
                      <span className="w-1 h-1 bg-stone-300 rounded-full" />
                      <span className="flex items-center gap-1">
                        <Truck className="w-3 h-3" /> Free
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <DishModal item={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
