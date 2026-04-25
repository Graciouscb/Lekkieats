'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, User, Menu, X, ChefHat, Search } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';

export default function Navbar() {
  const { totalItems, setIsOpen } = useCart();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-lg shadow-md shadow-stone-200/50'
          : 'bg-white/90 backdrop-blur-sm shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md shadow-orange-200 group-hover:shadow-lg group-hover:shadow-orange-300 transition-all duration-300 group-hover:scale-105">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-stone-900 tracking-tight">
              Lagos<span className="text-orange-500">Eats</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  pathname === link.href
                    ? 'text-orange-600 bg-orange-50 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search shortcut */}
            <Link
              href="/menu"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-50 text-stone-400 text-sm hover:bg-stone-100 hover:text-stone-600 transition-all duration-200 border border-stone-100"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline">Search dishes...</span>
            </Link>

            {/* Cart button */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-md shadow-orange-200 btn-press"
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="badge-bounce absolute -top-1.5 -right-1.5 w-5.5 h-5.5 min-w-[22px] bg-green-500 text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-md shadow-green-200 border-2 border-white">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* User menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-stone-50 hover:bg-stone-100 transition-all duration-200 border border-stone-100 btn-press"
                >
                  <div className="w-6 h-6 bg-gradient-to-br from-orange-200 to-orange-300 rounded-full flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-orange-700" />
                  </div>
                  <span className="hidden sm:block text-sm font-semibold text-stone-700 max-w-24 truncate">
                    {user.email?.split('@')[0]}
                  </span>
                </button>
                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-stone-100 py-1.5 z-20 animate-scale-in">
                      <div className="px-4 py-2.5 border-b border-stone-50">
                        <p className="text-xs text-stone-400">Signed in as</p>
                        <p className="text-sm font-semibold text-stone-900 truncate">{user.email}</p>
                      </div>
                      <Link href="/profile" className="block px-4 py-2.5 text-sm text-stone-700 hover:bg-orange-50 hover:text-orange-600 transition-colors font-medium">
                        My Profile
                      </Link>
                      <Link href="/profile" className="block px-4 py-2.5 text-sm text-stone-700 hover:bg-orange-50 hover:text-orange-600 transition-colors font-medium">
                        Order History
                      </Link>
                      <Link href="/admin" className="block px-4 py-2.5 text-sm text-stone-700 hover:bg-orange-50 hover:text-orange-600 transition-colors font-medium">
                        Admin Panel
                      </Link>
                      <hr className="my-1 border-stone-50" />
                      <button
                        onClick={() => { signOut(); setUserMenuOpen(false); }}
                        className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
                      >
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="hidden sm:flex items-center gap-1.5 px-5 py-2 rounded-xl bg-stone-900 text-white text-sm font-bold hover:bg-stone-800 transition-all duration-200 shadow-md btn-press"
              >
                <User className="w-4 h-4" />
                Sign In
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-xl text-stone-600 hover:bg-stone-50 transition-all duration-200 btn-press"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu with smooth animation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white px-4 py-4 space-y-1 animate-fade-in">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 btn-press ${
                pathname === link.href
                  ? 'text-orange-600 bg-orange-50'
                  : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {!user && (
            <Link
              href="/auth/login"
              className="flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-50 transition-colors btn-press"
            >
              <User className="w-4 h-4" />
              Sign In / Register
            </Link>
          )}
          {user && (
            <>
              <Link href="/profile" className="flex items-center px-4 py-3.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-50 transition-colors btn-press">
                My Profile & Orders
              </Link>
              <Link href="/admin" className="flex items-center px-4 py-3.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-50 transition-colors btn-press">
                Admin Panel
              </Link>
              <button onClick={signOut} className="flex items-center w-full px-4 py-3.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors btn-press">
                Sign Out
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
