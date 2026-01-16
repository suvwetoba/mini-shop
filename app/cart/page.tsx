'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) return <div className="text-center py-10">Your cart is empty. <Link href="/shop" className="text-blue-500 underline">Go Shop</Link></div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center border p-4 rounded">
            <div className="flex items-center gap-4">
              <img src={item.image} className="w-16 h-16 object-cover rounded" />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-500">${item.price}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                className="w-16 border p-1 rounded"
              />
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">Remove</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-between items-center border-t pt-4">
        <h2 className="text-2xl font-bold">Total: ${cartTotal}</h2>
        <Link href="/checkout" className="bg-green-600 text-white px-6 py-3 rounded text-lg hover:bg-green-700">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}