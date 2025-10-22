import React, { useState, useEffect } from 'react';
import { UniSwapIcon, SushiSwapIcon, PancakeSwapIcon } from './icons/ExchangeIcons';
import { Coin } from './Dashboard';
import { formatCurrency, formatLargeNumberCurrency } from './utils';

const API_BASE = 'https://corsproxy.io/?https://api.coingecko.com/api/v3';

interface ExchangeListProps {
    coinPrice: number | null;
    selectedCoin: Coin;
}

const exchanges = [
  { icon: <UniSwapIcon />, name: 'UniSwap', priceModifier: 1.0002, volumeBase: 150000000 },
  { icon: <SushiSwapIcon />, name: 'SushiSwap', priceModifier: 1.0005, volumeBase: 80000000 },
  { icon: <PancakeSwapIcon />, name: 'PancakeSwap', priceModifier: 0.9998, volumeBase: 200000000 },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const colors: { [key: string]: string } = {
      Trending: 'bg-purple-500/20 text-purple-400',
      Rising: 'bg-green-500/20 text-green-400',
      Limited: 'bg-yellow-500/20 text-yellow-400',
    };
    const colorClass = colors[status] || 'bg-gray-500/20 text-gray-400';
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${colorClass}`}>
        {status}
      </span>
    );
};

const generateVolume = (base: number) => {
    const variation = (Math.random() - 0.5) * 0.4; // +/- 20%
    return base * (1 + variation);
}

const ExchangeList: React.FC<ExchangeListProps> = ({ coinPrice, selectedCoin }) => {
    const [otherPairs, setOtherPairs] = useState<any[]>([]);

    useEffect(() => {
        const fetchOtherPairs = async () => {
            setOtherPairs([]);
            try {
                const otherCoinIds = ['bitcoin', 'ethereum', 'litecoin', 'binancecoin', 'solana', 'dogecoin']
                    .filter(id => id !== selectedCoin.id)
                    .slice(0, 3)
                    .join(',');

                const response = await fetch(`${API_BASE}/coins/markets?vs_currency=usd&ids=${otherCoinIds}&order=market_cap_desc&per_page=3&page=1&sparkline=false`);
                if (!response.ok) throw new Error('Failed to fetch other pairs');
                const data = await response.json();
                const formattedData = data.map((coin: any) => ({
                    name: `${coin.symbol.toUpperCase()}/USD`,
                    volume: formatLargeNumberCurrency(coin.total_volume),
                    price: formatCurrency(coin.current_price),
                    status: coin.price_change_percentage_24h > 2 ? 'Trending' : coin.price_change_percentage_24h > 0 ? 'Rising' : 'Limited',
                }));
                setOtherPairs(formattedData);
            } catch (error) {
                console.error("Error fetching other pairs:", error);
            }
        };
        fetchOtherPairs();
    }, [selectedCoin]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-dark-secondary rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Exchanges</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-400 uppercase">
                    <tr>
                        <th scope="col" className="py-3 pr-3">Exchange</th>
                        <th scope="col" className="py-3 px-3 text-right">Price/USD</th>
                        <th scope="col" className="py-3 pl-3 text-right">Volume (24h)</th>
                    </tr>
                </thead>
                <tbody>
                    {exchanges.map((ex, index) => (
                        <tr key={index} className="border-t border-gray-700 hover:bg-dark-tertiary/50 transition-colors">
                            <td className="py-4 pr-3 font-medium text-white whitespace-nowrap">
                                <div className="flex items-center space-x-3">
                                    {ex.icon}
                                    <span>{ex.name}</span>
                                </div>
                            </td>
                            <td className="py-4 px-3 text-gray-300 font-mono text-right">
                                {coinPrice ? formatCurrency(coinPrice * ex.priceModifier) : '...'}
                            </td>
                            <td className="py-4 pl-3 text-gray-300 font-mono text-right">{formatLargeNumberCurrency(generateVolume(ex.volumeBase))}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
      <div className="bg-dark-secondary rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Other Pairs</h3>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-400 uppercase">
                    <tr>
                        <th scope="col" className="py-3 pr-3">Pair</th>
                        <th scope="col" className="py-3 px-3 text-right">Volume</th>
                        <th scope="col" className="py-3 px-3 text-right">Price</th>
                        <th scope="col" className="py-3 pl-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {otherPairs.length > 0 ? otherPairs.map((pair, index) => (
                        <tr key={index} className="border-t border-gray-700 hover:bg-dark-tertiary/50 transition-colors">
                            <td className="py-4 pr-3 font-medium text-white whitespace-nowrap">{pair.name}</td>
                            <td className="py-4 px-3 text-gray-300 font-mono text-right">{pair.volume}</td>
                            <td className="py-4 px-3 text-gray-300 font-mono text-right">{pair.price}</td>
                            <td className="py-4 pl-3 text-gray-300"><StatusBadge status={pair.status as any} /></td>
                        </tr>
                    )) : (
                        [...Array(3)].map((_, index) => (
                            <tr key={index} className="border-t border-gray-700">
                                <td className="py-4 pr-3"><div className="h-4 bg-dark-tertiary rounded w-16 animate-pulse"></div></td>
                                <td className="py-4 px-3"><div className="h-4 bg-dark-tertiary rounded w-20 ml-auto animate-pulse"></div></td>
                                <td className="py-4 px-3"><div className="h-4 bg-dark-tertiary rounded w-16 ml-auto animate-pulse"></div></td>
                                <td className="py-4 pl-3"><div className="h-6 bg-dark-tertiary rounded-full w-20 animate-pulse"></div></td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default ExchangeList;