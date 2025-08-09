import Link from 'next/link';
import Card from '@/components/ui/Card';

export default function ShopListPage() {
  const dummyShops = [
    { id: '1', name: 'Central Store', location: 'Mumbai', owner: 'Rajesh' },
    { id: '2', name: 'North Outlet', location: 'Delhi', owner: 'Anita' },
    { id: '3', name: 'East Branch', location: 'Kolkata', owner: 'Suresh' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Shops</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dummyShops.map((shop) => (
          <Link
            key={shop.id}
            href={`/shop/${shop.id}`}
            className="block" // important for full clickable area
          >
            <Card title={shop.name}>
              <p><strong>Location:</strong> {shop.location}</p>
              <p><strong>Owner:</strong> {shop.owner}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
