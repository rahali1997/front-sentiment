
import React from 'react';
import type { Holding } from '../types';

interface PortfolioHoldingsProps {
  holdings: Holding[];
}

export const PortfolioHoldings: React.FC<PortfolioHoldingsProps> = ({ holdings }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg h-full">
      <h3 className="text-xl font-semibold mb-4 text-white">Portfolio Holdings</h3>
      <div className="overflow-auto" style={{maxHeight: 'calc(100vh - 200px)'}}>
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700/50 sticky top-0">
            <tr>
              <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-300 sm:pl-6">Instrument</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Type</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Quantity</th>
              <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-300">Current Price</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700 bg-gray-800">
            {holdings.map((holding) => (
              <tr key={holding.instrument}>
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">{holding.instrument}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">{holding.type}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">{holding.quantity.toLocaleString()}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">${holding.current_price.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
