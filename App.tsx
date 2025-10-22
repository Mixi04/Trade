import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

// Fix: Add type definition for window.ethereum to satisfy TypeScript at the App level
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
    };
  }
}

const App: React.FC = () => {
  const [connectedWalletAddress, setConnectedWalletAddress] = useState<string | null>(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const handleConnectWallet = useCallback(async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setConnectedWalletAddress(accounts[0]);
        setIsWalletModalOpen(false);
      } catch (error) {
        console.error("Wallet connection denied:", error);
        alert("Wallet connection was rejected. Please try again.");
      }
    } else {
      alert("No Ethereum browser extension detected. Please install MetaMask or another wallet.");
    }
  }, []);

  const handleDisconnectWallet = useCallback(() => {
    setConnectedWalletAddress(null);
  }, []);


  return (
    <div className="bg-dark-primary min-h-screen text-gray-200 font-sans">
      <Header connectedWalletAddress={connectedWalletAddress} />
      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <Dashboard
          connectedWalletAddress={connectedWalletAddress}
          isWalletModalOpen={isWalletModalOpen}
          setIsWalletModalOpen={setIsWalletModalOpen}
          onConnectWallet={handleConnectWallet}
          onDisconnectWallet={handleDisconnectWallet}
        />
      </main>
    </div>
  );
};

export default App;