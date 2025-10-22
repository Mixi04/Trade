import React, { useState, useMemo } from 'react';
import { Coin, CoinData } from './Dashboard';
import { formatCurrency } from './utils';

interface CoinSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  coins: Coin[];
  onSelectCoin: (symbol: string) => void;
  marketData: { [key: string]: CoinData };
}

const CoinSelectionModal: React.FC<CoinSelectionModalProps> = ({ isOpen, onClose, coins, onSelectCoin, marketData }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCoins = useMemo(() => {
    if (!searchTerm) return coins;
    return coins.filter(coin =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [coins, searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-dark-secondary rounded-2xl w-full max-w-md shadow-lg flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-700">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Select Market</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
          </div>
          <div className="mt-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-dark-tertiary text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-lime"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-400 uppercase sticky top-0 bg-dark-secondary z-10">
              <tr>
                <th scope="col" className="py-3 px-6">Asset</th>
                <th scope="col" className="py-3 px-6 text-right">Last Price</th>
                <th scope="col" className="py-3 px-6 text-right">24h Change</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoins.map(coin => {
                const data = marketData[coin.id];
                const priceChangeColor = data && data.change24h >= 0 ? 'text-green-400' : 'text-red-400';
                const Icon = coin.icon;

                return (
                  <tr
                    key={coin.id}
                    className="border-t border-gray-700 hover:bg-dark-tertiary/50 transition-colors cursor-pointer"
                    onClick={() => onSelectCoin(coin.symbol)}
                  >
                    <td className="py-4 px-6 font-medium text-white whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <Icon className="h-8 w-8" />
                        <div>
                          <div className="font-bold">{coin.symbol}</div>
                          <div className="text-xs text-gray-400">{coin.name.split('/')[0]}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-300 font-mono text-right">
                      {data ? formatCurrency(data.price) : '...'}
                    </td>
                    <td className={`py-4 px-6 font-mono text-right ${priceChangeColor}`}>
                      {data ? `${data.change24h.toFixed(2)}%` : '...'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CoinSelectionModal;