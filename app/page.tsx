import React from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="container mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link href="/shop" className="block">
        <Card title="Shops">
          Manage all your shops and locations.
        </Card>
      </Link>
      <Link href="/inventory" className="block">
        <Card title="Inventory">
          View and manage your inventory items.
        </Card>
      </Link>
      <Link href="/reports" className="block">
        <Card title="Reports">
          Generate sales and inventory reports.
        </Card>
      </Link>
    </div>
  );
}
