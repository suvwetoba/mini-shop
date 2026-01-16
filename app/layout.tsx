import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar'; // We will build this next
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="p-8 max-w-6xl mx-auto">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}