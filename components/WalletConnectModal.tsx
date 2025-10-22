import React from 'react';
import { MetaMaskIcon, TrustWalletIcon, BinanceWalletIcon } from './icons/WalletIcons';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: () => void;
}

const WalletOption: React.FC<{ icon: React.ReactNode; name: string; onClick: () => void }> = ({ icon, name, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center w-full p-4 bg-dark-tertiary rounded-lg hover:bg-gray-700 transition-colors"
  >
    {icon}
    <span className="ml-4 text-white font-semibold">{name}</span>
  </button>
);

const WalletConnectModal: React.FC<WalletConnectModalProps> = ({ isOpen, onClose, onConnect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-dark-secondary rounded-2xl w-full max-w-sm shadow-lg flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-700">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Connect Wallet</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
          </div>
        </div>
        <div className="p-6 space-y-4">
            <p className="text-sm text-gray-400">
                Connect with your favorite wallet. All browser extension wallets like MetaMask are supported.
            </p>
          <WalletOption
            icon={<MetaMaskIcon className="h-10 w-10" />}
            name="MetaMask / Browser Wallet"
            onClick={onConnect}
          />
          <WalletOption
            icon={<TrustWalletIcon className="h-10 w-10" />}
            name="Trust Wallet"
            onClick={onConnect}
          />
           <WalletOption
            icon={<BinanceWalletIcon className="h-10 w-10" />}
            name="Binance Wallet"
            onClick={onConnect}
          />
        </div>
      </div>
    </div>
  );
};

export default WalletConnectModal;
