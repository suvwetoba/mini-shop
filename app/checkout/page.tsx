'use client';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CheckoutPage() {
  const { cartTotal, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      clearCart();
      alert('Order placed successfully!');
      router.push('/'); // Redirect to Home
    }, 2000);
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="bg-gray-100 p-6 rounded mb-6">
        <p className="text-xl font-semibold">Order Total: ${cartTotal}</p>
      </div>
      
      <form onSubmit={handleCheckout} className="space-y-4">
        <div>
          <label className="block mb-1">Full Name</label>
          <input required type="text" className="w-full border p-2 rounded" placeholder="John Doe" />
        </div>
        <div>
          <label className="block mb-1">Address</label>
          <input required type="text" className="w-full border p-2 rounded" placeholder="123 Street" />
        </div>
        <div>
          <label className="block mb-1">Card Number (Fake)</label>
          <input required type="text" className="w-full border p-2 rounded" placeholder="0000 0000 0000 0000" />
        </div>
        <button 
          disabled={isProcessing}
          type="submit" 
          className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 disabled:bg-gray-400"
        >
          {isProcessing ? 'Processing...' : 'Pay Now'}
        </button>
      </form>
    </div>
  );
}