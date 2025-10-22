import React from 'react';
import { truncateAddress } from './utils';

const LumaTradeLogo: React.FC = () => (
  <div className="flex items-center space-x-2">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#BFFF0A"/>
      <path d="M2 17L12 22L22 17L12 12L2 17Z" fill="#BFFF0A" fillOpacity="0.6" />
    </svg>
    <span className="text-xl font-bold text-white">LumaTrade</span>
  </div>
);

const NavLink: React.FC<{ children: React.ReactNode; active?: boolean }> = ({ children, active }) => (
  <a
    href="#"
    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      active ? 'text-white bg-dark-tertiary' : 'text-gray-400 hover:text-white hover:bg-dark-secondary'
    }`}
  >
    {children}
  </a>
);

interface HeaderProps {
    connectedWalletAddress: string | null;
}

const Header: React.FC<HeaderProps> = ({ connectedWalletAddress }) => {
  return (
    <header className="bg-dark-primary border-b border-gray-800">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <LumaTradeLogo />
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink active>Dashboard</NavLink>
                <NavLink>Trade</NavLink>
                <NavLink>Market</NavLink>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {connectedWalletAddress && (
                <div className="hidden sm:flex items-center px-3 py-2 bg-dark-secondary rounded-lg text-sm font-mono text-gray-400">
                <span className="truncate max-w-[120px]">{truncateAddress(connectedWalletAddress)}</span>
                </div>
            )}
            <button className="bg-brand-lime text-black font-bold text-sm px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-lime-400 transition-colors">
              <span>Log in</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;