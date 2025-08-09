import Link from 'next/link';

export default function Sidebar() {
  return (
    <nav className="sidebar bg-gray-100 p-4">
      <ul className="space-y-4">
        <li>
          <Link href="/shop" className="block text-gray-700 hover:text-primary">
            Shops
          </Link>
        </li>
        <li>
          <Link href="/inventory" className="block text-gray-700 hover:text-primary">
            Inventory
          </Link>
        </li>
        <li>
          <Link href="/reports" className="block text-gray-700 hover:text-primary">
            Reports
          </Link>
        </li>
      </ul>
    </nav>
  );
}
