import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-primary text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold hover:text-secondary">
          ShopSphere
        </Link>
        <nav className="space-x-8 text-lg">
          <Link href="/" className="hover:text-secondary">
            Home
          </Link>
          <Link href="/shop" className="hover:text-secondary">
            Shops
          </Link>
          <Link href="/inventory" className="hover:text-secondary">
            Inventory
          </Link>
          <Link href="/reports" className="hover:text-secondary">
            Reports
          </Link>
        </nav>
      </div>
    </header>
  );
}
