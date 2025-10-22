
import React from 'react';

export const UniSwapIcon: React.FC = () => (
    <div className="h-6 w-6 rounded-full bg-[#FF007A] flex items-center justify-center">
        <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
            <path d="M10.25 0H3.75C1.6788 0 0 1.6335 0 3.65V12.35C0 14.3665 1.6788 16 3.75 16H6.125V10.1L8.25 8.125L6.125 6.15V3.65H8.25V0H10.25ZM14 3.65V6.15H11.75V8.125L14 10.1V12.35C14 14.3665 12.3212 16 10.25 16H7.875V0H10.25C12.3212 0 14 1.6335 14 3.65Z" fill="currentColor"/>
        </svg>
    </div>
);

export const SushiSwapIcon: React.FC = () => (
    <div className="h-6 w-6 rounded-full bg-[#0c1e35] flex items-center justify-center">
        <img src="https://s2.coinmarketcap.com/static/img/coins/64x64/6758.png" alt="SushiSwap" className="h-full w-full"/>
    </div>
);

export const PancakeSwapIcon: React.FC = () => (
    <div className="h-6 w-6 rounded-full bg-[#d1884f] flex items-center justify-center">
       <img src="https://s2.coinmarketcap.com/static/img/coins/64x64/7186.png" alt="PancakeSwap" className="h-full w-full"/>
    </div>
);
