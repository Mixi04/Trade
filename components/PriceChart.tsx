import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Coin } from './Dashboard';
import { formatCurrency } from './utils';

const timeframes = [
    { label: '24h', value: '1' },
    { label: '1w', value: '7' },
    { label: '1m', value: '30' },
    { label: '1y', value: '365' },
];

const TimeframeButton: React.FC<{ children: React.ReactNode; active?: boolean; onClick: () => void; }> = ({ children, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
      active ? 'bg-dark-tertiary text-white' : 'bg-transparent text-gray-400 hover:bg-dark-secondary hover:text-white'
    }`}
  >
    {children}
  </button>
);

const ChartIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <button className="p-2 rounded-md text-gray-400 hover:bg-dark-tertiary hover:text-white transition-colors">
        {children}
    </button>
);

const CandlestickIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24">
        <path d="M8 17V11H11V17H8Z" fill="currentColor" />
        <path d="M9.5 11V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9.5 17V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 14V9H17V14H14Z" fill="currentColor" />
        <path d="M15.5 9V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15.5 14V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);


const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/50 backdrop-blur-sm p-3 rounded-lg border border-gray-700">
          <p className="text-sm text-white font-bold">{formatCurrency(payload[0].value)}</p>
          <p className="text-xs text-gray-400">{label}</p>
        </div>
      );
    }
    return null;
};

const LoadingSkeleton = () => (
    <div className="h-80 w-full bg-dark-tertiary animate-pulse rounded-lg"></div>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

interface PriceChartProps {
    coinData: { price: number; change24h: number } | null;
    livePrice: number | null;
    chartData: any[];
    loading: boolean;
    setTimeframe: (tf: string) => void;
    activeTimeframe: string;
    selectedCoin: Coin;
    setIsModalOpen: (isOpen: boolean) => void;
}

const PriceChart: React.FC<PriceChartProps> = ({ coinData, livePrice, chartData, loading, setTimeframe, activeTimeframe, selectedCoin, setIsModalOpen }) => {
  const priceChangeColor = coinData && coinData.change24h >= 0 ? 'text-green-400' : 'text-red-400';
  const priceChangeSign = coinData && coinData.change24h >= 0 ? '+' : '';
  const SelectedCoinIcon = selectedCoin.icon;

  return (
    <div className="bg-dark-secondary rounded-2xl p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center space-x-3 p-2 -ml-2 rounded-lg hover:bg-dark-tertiary transition-colors"
                aria-label="Select market"
            >
                <SelectedCoinIcon className="h-10 w-10" />
                <h2 className="text-xl font-bold text-white">{selectedCoin.name}</h2>
                <ChevronDownIcon className="h-5 w-5 text-gray-400" />
            </button>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-2xl font-bold text-white">
                {livePrice !== null ? formatCurrency(livePrice) : 'Loading...'}
              </p>
              {coinData && (
                <p className={`text-sm font-semibold ${priceChangeColor}`}>
                  {priceChangeSign}{coinData.change24h.toFixed(2)}% today
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-1 sm:space-x-2 bg-dark-primary p-1 rounded-full">
          {timeframes.map(tf => (
            <TimeframeButton 
              key={tf.value} 
              active={activeTimeframe === tf.value}
              onClick={() => setTimeframe(tf.value)}
            >
              {tf.label}
            </TimeframeButton>
          ))}
        </div>
      </div>

      <div className="h-80 w-full">
        {loading ? <LoadingSkeleton /> : (
            <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#bfff0a" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#bfff0a" stopOpacity={0}/>
                </linearGradient>
                </defs>
                <XAxis 
                    dataKey="time" 
                    tick={{ fill: '#6b7280', fontSize: 12 }} 
                    axisLine={false} 
                    tickLine={false} 
                    tickFormatter={(str) => {
                        const date = new Date(str);
                        if (activeTimeframe === '1') return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
                    }}
                />
                <YAxis 
                    tick={{ fill: '#6b7280', fontSize: 12 }} 
                    axisLine={false} 
                    tickLine={false} 
                    domain={['dataMin', 'dataMax']} 
                    tickFormatter={(value: number) => `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`} 
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#bfff0a', strokeWidth: 1, strokeDasharray: '3 3' }}/>
                <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#bfff0a" 
                    strokeWidth={2} 
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                    activeDot={{ r: 6, fill: '#bfff0a', stroke: '#131722', strokeWidth: 2 }} 
                />
            </AreaChart>
            </ResponsiveContainer>
        )}
      </div>

       <div className="flex items-center justify-end space-x-2 mt-4">
          <ChartIcon>
            <CandlestickIcon />
          </ChartIcon>
          <ChartIcon>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </ChartIcon>
          <ChartIcon>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </ChartIcon>
       </div>
    </div>
  );
};

export default PriceChart;