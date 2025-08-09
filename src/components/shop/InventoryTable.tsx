import React from 'react';

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

interface InventoryTableProps {
  shopId: string;
}

const dummyInventory: InventoryItem[] = [
  { id: 'i1', name: 'Apple', quantity: 50, price: 30 },
  { id: 'i2', name: 'Banana', quantity: 100, price: 10 },
  { id: 'i3', name: 'Orange', quantity: 70, price: 20 },
];

export default function InventoryTable({ shopId }: InventoryTableProps) {
  // TODO: Fetch real inventory data by shopId here

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Inventory</h2>
      <table className="w-full table-auto border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
            <th className="border border-gray-300 px-4 py-2 text-right">Quantity</th>
            <th className="border border-gray-300 px-4 py-2 text-right">Price (₹)</th>
          </tr>
        </thead>
        <tbody>
          {dummyInventory.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{item.name}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{item.quantity}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
