import React, { useState, useEffect } from 'react';
import { UsdIcon } from './icons/CryptoIcons';
import { Coin } from './Dashboard';
import { formatCoinAmount, formatCurrency, truncateAddress } from './utils';

interface TradePanelProps {
  coinPrice: number | null;
  selectedCoin: Coin;
  connectedWalletAddress: string | null;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
}

const TradePanel: React.FC<TradePanelProps> = ({ coinPrice, selectedCoin, connectedWalletAddress, onConnectWallet, onDisconnectWallet }) => {
  const [activeTab, setActiveTab] = useState('BUY');
  const [coinAmount, setCoinAmount] = useState('1');
  const [usdAmount, setUsdAmount] = useState('');
  
  const SelectedCoinIcon = selectedCoin.icon;
  
  useEffect(() => {
    const defaultAmount = '1';
    setCoinAmount(defaultAmount);
    if(coinPrice) {
        setUsdAmount((parseFloat(defaultAmount) * coinPrice).toFixed(2));
    } else {
        setUsdAmount('');
    }
  }, [selectedCoin, coinPrice]);

  const handleCoinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCoinAmount(value);
    if (coinPrice && !isNaN(parseFloat(value))) {
        setUsdAmount((parseFloat(value) * coinPrice).toFixed(2));
    } else if (value === '') {
        setUsdAmount('');
    }
  };

  const handleUsdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, '');
    setUsdAmount(value);
    if (coinPrice && !isNaN(parseFloat(value))) {
        setCoinAmount((parseFloat(value) / coinPrice).toFixed(5));
    } else if (value === '') {
        setCoinAmount('');
    }
  };

  const TabButton: React.FC<{ name: string }> = ({ name }) => (
    <button
      onClick={() => setActiveTab(name)}
      className={`w-full py-2 text-sm font-bold rounded-lg transition-colors ${
        activeTab === name ? 'bg-dark-tertiary text-white' : 'text-gray-400 hover:text-white'
      }`}
    >
      {name}
    </button>
  );

  const SummaryRow: React.FC<{ label: string, value: string }> = ({ label, value }) => (
    <div className="flex justify-between text-xs">
      <span className="text-gray-400">{label}</span>
      <span className="text-white font-medium font-mono">{value}</span>
    </div>
  );

  const feePercentage = 0.0015;
  const numericUsdToSpend = parseFloat(usdAmount) || 0;
  const estimatedFeeUSD = numericUsdToSpend * feePercentage;
  const amountForCrypto = numericUsdToSpend - estimatedFeeUSD;
  const amountToReceiveCoin = coinPrice ? amountForCrypto / coinPrice : 0;

  return (
    <div className="bg-dark-secondary rounded-2xl p-6 space-y-6">
      <div className="bg-dark-primary p-1 rounded-xl flex">
        <TabButton name="BUY" />
        <TabButton name="SELL" />
      </div>

      <div className="relative">
        <div className="bg-dark-tertiary p-4 rounded-xl space-y-1">
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>You Buy</span>
            <span>Balance: 293.187</span>
          </div>
          <div className="flex justify-between items-center">
            <input
              type="number"
              className="bg-transparent text-2xl font-bold text-white w-full focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              value={coinAmount}
              onChange={handleCoinChange}
              placeholder="0.0"
              step="any"
            />
            <div className="flex items-center space-x-2 bg-dark-secondary px-3 py-1.5 rounded-lg cursor-pointer">
              <SelectedCoinIcon className="h-5 w-5" />
              <span className="text-white font-bold text-sm">{selectedCoin.symbol}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <button className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-dark-secondary p-2 rounded-full border-4 border-dark-secondary hover:bg-dark-tertiary transition-transform duration-200 hover:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 12l-4-4m4 4l4-4m6 8v-12m0 12l-4-4m4 4l4-4" /></svg>
        </button>

        <div className="bg-dark-tertiary p-4 rounded-xl space-y-1 mt-2">
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>You Spend</span>
            <span>Balance: 12,987.21</span>
          </div>
          <div className="flex justify-between items-center">
            <input
              type="number"
              className="bg-transparent text-2xl font-bold text-white w-full focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              value={usdAmount}
              onChange={handleUsdChange}
              placeholder="0.00"
              step="any"
            />
            <div className="flex items-center space-x-2 bg-dark-secondary px-3 py-1.5 rounded-lg cursor-pointer">
              <UsdIcon className="h-5 w-5" />
              <span className="text-white font-bold text-sm">USD</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <button className="w-full bg-brand-lime text-black font-bold py-3 rounded-xl hover:bg-lime-400 transition-colors">
          Buy {selectedCoin.symbol}
        </button>
        {connectedWalletAddress ? (
            <button onClick={onDisconnectWallet} className="w-full bg-dark-tertiary text-white font-bold py-3 rounded-xl hover:bg-opacity-80 transition-colors flex items-center justify-center space-x-2">
                <span className='font-mono'>{truncateAddress(connectedWalletAddress)}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            </button>
        ) : (
            <button onClick={onConnectWallet} className="w-full bg-dark-tertiary text-white font-bold py-3 rounded-xl hover:bg-opacity-80 transition-colors flex items-center justify-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                <span>Connect Wallet</span>
            </button>
        )}
      </div>

      <div className="bg-dark-tertiary p-4 rounded-xl divide-y divide-gray-700/50">
        <div className="pb-3">
          <SummaryRow label="Available Balance" value={`293.187 ${selectedCoin.symbol}`} />
        </div>
        <div className="py-3">
          <SummaryRow label="Estimate Fee" value={formatCurrency(estimatedFeeUSD)} />
        </div>
        <div className="py-3">
          <SummaryRow label="You will receive" value={`${formatCoinAmount(amountToReceiveCoin, 5)} ${selectedCoin.symbol}`} />
        </div>
        <div className="pt-3">
          <SummaryRow label="Spread" value="0%" />
        </div>
      </div>
    </div>
  );
};

export default TradePanel;