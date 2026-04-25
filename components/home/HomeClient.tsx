'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, Clock, MapPin, ChevronRight, TrendingUp, Flame, Truck, ShieldCheck } from 'lucide-react';
import { MenuItem, Restaurant, Category } from '@/lib/types';
import DishModal from '@/components/DishModal';

interface HomeClientProps {
  featuredDishes: MenuItem[];
  restaurants: Restaurant[];
  categories: Category[];
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(price);

export default function HomeClient({ featuredDishes, restaurants, categories }: HomeClientProps) {
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 min-h-[560px] flex items-center">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle at 20px 20px, white 1.5px, transparent 1.5px)`,
            backgroundSize: '44px 44px'
          }}
        />
        {/* Floating food images */}
        <div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden hidden lg:block">
          <div className="absolute right-[-40px] top-[10%] w-52 h-52 rounded-full overflow-hidden shadow-2xl animate-float opacity-80 border-4 border-white/20">
            <img src="https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=400" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute right-[180px] top-[45%] w-36 h-36 rounded-full overflow-hidden shadow-2xl opacity-70 border-4 border-white/20" style={{ animationDelay: '1s' }}>
            <img src="https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=300" alt="" className="w-full h-full object-cover animate-float" />
          </div>
          <div className="absolute right-[60px] bottom-[8%] w-28 h-28 rounded-full overflow-hidden shadow-xl opacity-60 border-4 border-white/20" style={{ animationDelay: '2s' }}>
            <img src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=250" alt="" className="w-full h-full object-cover animate-float" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-500/60 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className={`max-w-2xl transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/10">
              <Flame className="w-4 h-4 text-yellow-300" />
              Lagos; #1 Food Delivery Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Mouth-Watering Naija Food <br />{' '}
              <span className="gradient-text">Delivered Hot</span>
            </h1>
            <p className="mt-5 text-orange-100 text-lg sm:text-xl max-w-lg leading-relaxed">
              From smoky party Jollof to sizzling Suya &Jollof Rice order from Lagos best kitchens and enjoy in 30 minutes.
            </p>

            {/* Search bar */}
            <div className="mt-8 flex gap-3 max-w-lg">
              <div className="flex-1 flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5 shadow-xl shadow-orange-900/10">
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Enter your delivery address..."
                  className="flex-1 text-stone-700 placeholder-stone-400 outline-none text-sm bg-transparent"
                />
              </div>
              <Link
                href="/menu"
                className="btn-press px-6 py-3.5 bg-stone-900 text-white font-bold rounded-2xl hover:bg-stone-800 transition-colors shadow-xl shadow-orange-900/10 whitespace-nowrap text-sm"
              >
                Find Food
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4 mt-10">
              {[
                { icon: Truck, value: '30 min', label: 'Avg. Delivery' },
                { icon: Star, value: '4.8', label: 'App Rating' },
                { icon: ShieldCheck, value: '500+', label: 'Menu Items' },
              ].map((stat, i) => (
                <div key={stat.label} className={`flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2.5 border border-white/10 animate-fade-up stagger-${i + 1}`}>
                  <stat.icon className="w-4 h-4 text-yellow-300" />
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">{stat.value}</p>
                    <p className="text-orange-200 text-[11px]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L1440 80L1440 25C1200 70 960 0 720 30C480 60 240 15 0 40L0 80Z" fill="#fff7ed" />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className={`flex items-center justify-between mb-6 transition-all duration-500 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-2xl font-bold text-stone-900">Browse by Category</h2>
          <Link href="/menu" className="text-orange-600 text-sm font-semibold hover:text-orange-700 flex items-center gap-1 group">
            See all <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/menu?category=${cat.slug}`}
              className={`flex flex-col items-center gap-2 p-3 sm:p-4 bg-white rounded-2xl hover:bg-orange-50 hover:shadow-lg hover:shadow-orange-100 transition-all duration-300 group cursor-pointer border border-transparent hover:border-orange-200 btn-press animate-fade-up stagger-${i + 1}`}
            >
              <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
              <span className="text-[11px] sm:text-xs font-semibold text-stone-600 group-hover:text-orange-600 text-center leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-stone-900">Featured Dishes</h2>
          </div>
          <Link href="/menu" className="text-orange-600 text-sm font-semibold hover:text-orange-700 flex items-center gap-1 group">
            View all <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredDishes.map((dish, i) => (
            <button
              key={dish.id}
              onClick={() => setSelectedDish(dish)}
              className={`bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-100/50 transition-all duration-500 group text-left border border-stone-100 hover:border-orange-200 btn-press animate-fade-up stagger-${i + 1}`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={`${dish.image_url}&w=600&h=400&fit=crop`}
                  alt={dish.name}
                  className="w-full h-full object-cover food-img"
                  loading="lazy"
                />
                {/* Gradient overlay for appetizing depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                {/* Dietary badges */}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  {dish.is_vegan && (
                    <span className="px-2.5 py-1 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full">Vegan</span>
                  )}
                  {dish.is_halal && (
                    <span className="px-2.5 py-1 bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full">Halal</span>
                  )}
                </div>
                {/* Hover add-to-cart pill */}
                <div className="absolute bottom-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="px-4 py-2 bg-orange-500 text-white text-xs font-bold rounded-full shadow-lg shadow-orange-500/30 flex items-center gap-1.5">
                    Add to cart <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
                {/* Price tag */}
                <div className="absolute bottom-3 left-3">
                  <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-orange-600 text-sm font-black rounded-xl shadow-md">
                    {formatPrice(dish.price)}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-stone-900 text-base leading-tight group-hover:text-orange-600 transition-colors line-clamp-1">
                  {dish.name}
                </h3>
                {dish.restaurant && (
                  <p className="text-stone-400 text-xs mt-1 flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    {(dish.restaurant as any).name}
                  </p>
                )}
                <p className="text-stone-500 text-sm mt-2 line-clamp-2 leading-relaxed">{dish.description}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-stone-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> 30-40 min
                  </span>
                  <span className="w-1 h-1 bg-stone-300 rounded-full" />
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5" /> Free delivery
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Restaurants */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-stone-900">Popular Restaurants</h2>
          <Link href="/menu" className="text-orange-600 text-sm font-semibold hover:text-orange-700 flex items-center gap-1 group">
            View all <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {restaurants.map((restaurant, i) => (
            <Link
              key={restaurant.id}
              href={`/menu?restaurant=${restaurant.id}`}
              className={`bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-100/50 transition-all duration-500 group border border-stone-100 hover:border-orange-200 btn-press animate-fade-up stagger-${i + 1}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={`${restaurant.image_url}&w=600&h=400&fit=crop`}
                  alt={restaurant.name}
                  className="w-full h-full object-cover food-img"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-bold text-white text-xl leading-tight">{restaurant.name}</h3>
                  <p className="text-white/70 text-sm mt-0.5">{restaurant.cuisine_type}</p>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-md">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-bold text-stone-900">{restaurant.rating}</span>
                </div>
              </div>
              <div className="p-4 flex items-center gap-4 text-sm text-stone-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-400" />
                  {restaurant.delivery_time}
                </span>
                <span className="w-1 h-1 bg-stone-300 rounded-full" />
                <span>Min. {formatPrice(restaurant.min_order)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 p-8 sm:p-12 text-white shadow-xl shadow-green-200/30">
          <div className="absolute right-0 top-0 w-72 h-full opacity-15 overflow-hidden">
            <img
              src="https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full" />
          <div className="relative">
            <p className="text-green-200 font-bold text-sm uppercase tracking-wider mb-2">Limited Time Offer</p>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              Free Delivery on<br />Your First Order!
            </h2>
            <p className="text-green-100 mt-3 max-w-sm leading-relaxed">
              Use code <span className="font-bold bg-white/20 px-2.5 py-0.5 rounded-lg">Lagos 1st</span> at checkout and enjoy free delivery on us.
            </p>
            <Link
              href="/menu"
              className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 bg-white text-green-700 font-bold rounded-xl hover:bg-green-50 transition-colors shadow-md btn-press text-sm"
            >
              Order Now <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl font-bold text-stone-900 text-center mb-10">How LagosEats Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Browse & Choose', desc: 'Explore hundreds of authentic Nigerian dishes from top Lagos restaurants.', emoji: '🔍' },
            { step: '2', title: 'Place Your Order', desc: 'Add items to cart, enter your address, and pay securely online.', emoji: '📱' },
            { step: '3', title: 'Enjoy Hot Food', desc: 'Your meal is prepared fresh and delivered to your door in 30 minutes.', emoji: '🍽️' },
          ].map((item, i) => (
            <div key={item.step} className={`text-center p-6 bg-white rounded-3xl shadow-sm border border-stone-100 hover:shadow-lg hover:border-orange-200 transition-all duration-300 btn-press animate-fade-up stagger-${i + 1}`}>
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
                {item.emoji}
              </div>
              <div className="w-7 h-7 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center mx-auto mb-3">
                {item.step}
              </div>
              <h3 className="font-bold text-stone-900 text-lg mb-2">{item.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">L</div>
                <span className="text-white font-bold text-lg">LagosEats </span>
              </div>
              <p className="text-sm leading-relaxed">Authentic Nigerian food delivered fresh to your doorstep across Lagos.</p>
            </div>
            {[
              { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Press'] },
              { title: 'Support', links: ['Help Center', 'Contact Us', 'Track Order', 'FAQs'] },
              { title: 'Legal', links: ['Terms of Service', 'Privacy Policy', 'Cookie Policy'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm hover:text-orange-400 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-800 pt-6 text-center text-sm">
            <p>&copy; 2026 LagosEats . Made with love in Lagos, Nigeria.</p>
          </div>
        </div>
      </footer>

      {/* Dish modal */}
      <DishModal item={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
