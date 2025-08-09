// app/shop/[id]/page.tsx
import React from 'react';

interface ShopPageProps {
  params: {
    id: string;
  };
}

interface Shop {
  id: string;
  name: string;
  location: string;
  owner: string;
  description?: string;
}

// Dummy data for example; replace with real API fetch in the future
const dummyShops: Shop[] = [
  { id: '1', name: 'Central Store', location: 'Mumbai', owner: 'Rajesh', description: 'Main store in Mumbai' },
  { id: '2', name: 'North Outlet', location: 'Delhi', owner: 'Anita', description: 'North Delhi branch' },
  { id: '3', name: 'East Branch', location: 'Kolkata', owner: 'Suresh', description: 'East Kolkata outlet' },
];

export default function ShopDetailPage({ params }: ShopPageProps) {
  const { id } = params;
  const shop = dummyShops.find((s) => s.id === id);

  if (!shop) {
    return <div className="p-6 text-red-600">Shop not found.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{shop.name}</h1>
      <p><strong>Location:</strong> {shop.location}</p>
      <p><strong>Owner:</strong> {shop.owner}</p>
      <p className="mt-4">{shop.description}</p>
    </div>
  );
}
