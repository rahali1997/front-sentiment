
import React, { useState, useMemo } from 'react';
import type { Portfolio } from '../types';
import { SearchIcon } from './icons';

interface PortfolioSearchProps {
  portfolios: Portfolio[];
  onSelect: (portfolio: Portfolio) => void;
  selectedPortfolioId: string | null;
}

export const PortfolioSearch: React.FC<PortfolioSearchProps> = ({ portfolios, onSelect, selectedPortfolioId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const filteredPortfolios = useMemo(() => {
    if (!searchTerm) return portfolios;
    return portfolios.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, portfolios]);

  return (
    <div className="relative">
      <label htmlFor="portfolio-name" className="block text-sm font-medium text-gray-400 mb-1">Portfolio Name</label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <SearchIcon className="h-5 w-5 text-gray-500" />
        </div>
        <input
          type="text"
          id="portfolio-name"
          className="block w-full rounded-md border-0 bg-gray-700 py-2 pl-10 pr-3 text-gray-300 ring-1 ring-inset ring-gray-600 placeholder:text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm"
          placeholder="Search portfolio..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)} 
        />
      </div>
      {isFocused && filteredPortfolios.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-gray-800 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          {filteredPortfolios.map(portfolio => (
            <li
              key={portfolio._id}
              className={`relative cursor-pointer select-none py-2 px-4 hover:bg-gray-700 ${selectedPortfolioId === portfolio._id ? 'bg-primary/20 text-primary' : ''}`}
              onClick={() => {
                onSelect(portfolio);
                setSearchTerm(portfolio.name);
                setIsFocused(false);
              }}
            >
              {portfolio.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
