'use client';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">
      <Link href="/" className="text-xl font-bold">MiniShop</Link>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/shop">Shop</Link>
        <Link href="/cart" className="relative">
          Cart 🛒
          {cartCount > 0 && (
            <span className="absolute -top-3 -right-3 bg-red-500 text-xs rounded-full px-2 py-0.5">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}