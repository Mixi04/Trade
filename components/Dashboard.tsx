import React, { useState, useEffect, useCallback } from 'react';
import PriceChart from './PriceChart';
import TradePanel from './TradePanel';
import ExchangeList from './ExchangeList';
import { EthIcon, BtcIcon, LtcIcon, BnbIcon, SolIcon, DogeIcon } from './icons/CryptoIcons';
import CoinSelectionModal from './CoinSelectionModal';
import WalletConnectModal from './WalletConnectModal';

const API_BASE = 'https://corsproxy.io/?https://api.coingecko.com/api/v3';

export interface CoinData {
  price: number;
  change24h: number;
}

export interface Coin {
  id: string;
  name: string;
  symbol: string;
  icon: React.FC<{className?: string}>;
}

const coins: { [key: string]: Coin } = {
    ETH: { id: 'ethereum', name: 'Ethereum/USD', symbol: 'ETH', icon: EthIcon },
    BTC: { id: 'bitcoin', name: 'Bitcoin/USD', symbol: 'BTC', icon: BtcIcon },
    LTC: { id: 'litecoin', name: 'Litecoin/USD', symbol: 'LTC', icon: LtcIcon },
    BNB: { id: 'binancecoin', name: 'BNB/USD', symbol: 'BNB', icon: BnbIcon },
    SOL: { id: 'solana', name: 'Solana/USD', symbol: 'SOL', icon: SolIcon },
    DOGE: { id: 'dogecoin', name: 'Dogecoin/USD', symbol: 'DOGE', icon: DogeIcon },
};

interface DashboardProps {
  connectedWalletAddress: string | null;
  isWalletModalOpen: boolean;
  setIsWalletModalOpen: (isOpen: boolean) => void;
  onConnectWallet: () => Promise<void>;
  onDisconnectWallet: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  connectedWalletAddress,
  isWalletModalOpen,
  setIsWalletModalOpen,
  onConnectWallet,
  onDisconnectWallet,
}) => {
  const [selectedCoin, setSelectedCoin] = useState<Coin>(coins.ETH);
  const [coinData, setCoinData] = useState<CoinData | null>(null);
  const [livePrice, setLivePrice] = useState<number | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [timeframe, setTimeframe] = useState('1'); // Default to 24h (1 day)
  const [loading, setLoading] = useState(true);
  const [isCoinModalOpen, setIsCoinModalOpen] = useState(false);
  const [marketData, setMarketData] = useState<{[key: string]: CoinData}>({});
  
  const fetchCurrentPrice = useCallback(async (coinId: string) => {
    try {
      const response = await fetch(`${API_BASE}/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true`);
      if (!response.ok) throw new Error('Failed to fetch price');
      const data = await response.json();
      const newPrice = data[coinId].usd;
      setCoinData({
        price: newPrice,
        change24h: data[coinId].usd_24h_change,
      });
      setLivePrice(newPrice);
    } catch (error) {
      console.error("Error fetching current price:", error);
    }
  }, []);

  const fetchChartData = useCallback(async (coinId: string, days: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`);
      if (!response.ok) throw new Error('Failed to fetch chart data');
      const data = await response.json();
      const formattedData = data.prices.map((price: [number, number]) => ({
        time: new Date(price[0]).toLocaleString(),
        price: price[1],
      }));
      setChartData(formattedData);
    } catch (error) {
      console.error("Error fetching chart data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch market data for all coins for the selection modal
  useEffect(() => {
    const fetchMarketData = async () => {
        const coinIds = Object.values(coins).map(c => c.id).join(',');
        try {
            const response = await fetch(`${API_BASE}/simple/price?ids=${coinIds}&vs_currencies=usd&include_24hr_change=true`);
            if (!response.ok) throw new Error('Failed to fetch market data');
            const data = await response.json();
            
            const formattedMarketData: {[key: string]: CoinData} = {};
            for (const coinId in data) {
                formattedMarketData[coinId] = {
                    price: data[coinId].usd,
                    change24h: data[coinId].usd_24h_change,
                };
            }
            setMarketData(formattedMarketData);
        } catch (error) {
            console.error("Error fetching market data:", error);
        }
    };
    fetchMarketData();
  }, []);

  useEffect(() => {
    fetchCurrentPrice(selectedCoin.id);
    const priceInterval = setInterval(() => fetchCurrentPrice(selectedCoin.id), 10000);
    return () => clearInterval(priceInterval);
  }, [selectedCoin, fetchCurrentPrice]);
  
  useEffect(() => {
    const simulationInterval = setInterval(() => {
      setLivePrice(prevPrice => {
        if (prevPrice === null) return null;
        const fluctuation = (Math.random() - 0.5) * (prevPrice * 0.0001);
        return prevPrice + fluctuation;
      });
    }, 1000);
    return () => clearInterval(simulationInterval);
  }, []);

  useEffect(() => {
    fetchChartData(selectedCoin.id, timeframe);
  }, [selectedCoin, timeframe, fetchChartData]);

  useEffect(() => {
    if (timeframe === '1' && coinData) {
      setChartData(prevData => {
        if (prevData.length === 0) return prevData;
        const newPoint = { time: new Date().toLocaleString(), price: coinData.price };
        if (prevData[prevData.length - 1].price === newPoint.price) return prevData;
        return [...prevData.slice(1), newPoint];
      });
    }
  }, [coinData, timeframe]);

  const handleCoinChange = useCallback((symbol: string) => {
    setCoinData(null);
    setLivePrice(null);
    setChartData([]);
    setSelectedCoin(coins[symbol]);
    setIsCoinModalOpen(false); // Close modal on selection
  }, []);

  return (
    <>
      <div className="mx-auto max-w-[1600px] grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-9">
          <div className="flex flex-col gap-6">
            <PriceChart
              coinData={coinData}
              livePrice={livePrice}
              chartData={chartData}
              loading={loading}
              setTimeframe={setTimeframe}
              activeTimeframe={timeframe}
              selectedCoin={selectedCoin}
              setIsModalOpen={setIsCoinModalOpen}
            />
            <ExchangeList coinPrice={livePrice} selectedCoin={selectedCoin} />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-3">
          <TradePanel 
            coinPrice={livePrice} 
            selectedCoin={selectedCoin} 
            connectedWalletAddress={connectedWalletAddress}
            onConnectWallet={() => setIsWalletModalOpen(true)}
            onDisconnectWallet={onDisconnectWallet}
          />
        </div>
      </div>
      <CoinSelectionModal
        isOpen={isCoinModalOpen}
        onClose={() => setIsCoinModalOpen(false)}
        coins={Object.values(coins)}
        onSelectCoin={handleCoinChange}
        marketData={marketData}
      />
       <WalletConnectModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={onConnectWallet}
      />
    </>
  );
};

export default Dashboard;