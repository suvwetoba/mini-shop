import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-5xl font-bold mb-6">Welcome to MiniShop</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-lg">
        The best place to find minimalist items for your daily life. 
        Experience our seamless shopping cart built with Next.js.
      </p>
      <div className="flex gap-4">
        <Link 
          href="/shop" 
          className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
        >
          Start Shopping
        </Link>
        <Link 
          href="/cart" 
          className="bg-gray-200 text-gray-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-300 transition"
        >
          View Cart
        </Link>
      </div>
    </div>
  );
}