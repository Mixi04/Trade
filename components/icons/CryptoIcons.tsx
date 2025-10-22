import React from 'react';

export const EthIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22.75L3.5 12L12 1.25L20.5 12L12 22.75Z" fill="#7183A2"/>
    <path d="M12 22.75L12 1.25L20.5 12L12 22.75Z" fill="#BDC6DA"/>
    <path d="M3.5 12L12 16.5L20.5 12L12 7.5L3.5 12Z" fill="#4B5872"/>
    <path d="M12 16.5V7.5L20.5 12L12 16.5Z" fill="#7183A2"/>
  </svg>
);

export const BtcIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#F7931A"/>
        <path d="M8.5957 7.83105H12.793C13.8867 7.83105 14.7744 8.0127 15.4561 8.37598C16.1436 8.7334 16.4873 9.28809 16.4873 10.0391C16.4873 10.5889 16.3262 11.0547 16.0039 11.4365C15.6816 11.8125 15.2285 12.0801 14.6445 12.2373V12.3164C15.4248 12.4443 16.0127 12.7236 16.4082 13.1543C16.8096 13.5791 17.01 14.1885 17.01 14.9824C17.01 15.7178 16.7119 16.3271 16.1152 16.8096C15.5244 17.2861 14.6709 17.5244 13.5547 17.5244H8.5957V7.83105ZM10.4512 9.40918V11.668H12.5518C13.2568 11.668 13.7852 11.4912 14.1367 11.1377C14.4941 10.7783 14.6729 10.3018 14.6729 9.70801C14.6729 9.10254 14.4941 8.62012 14.1367 8.26074C13.7852 7.89551 13.2568 7.71289 12.5518 7.71289L10.4512 9.40918ZM10.4512 13.2217V15.9482H12.8721C13.623 15.9482 14.1924 15.7715 14.5791 15.418C14.9717 15.0586 15.168 14.542 15.168 13.8682C15.168 13.2275 14.9775 12.7451 14.5967 12.4209C14.2158 12.0908 13.6465 11.9258 12.8887 11.9258L10.4512 13.2217Z" fill="white"/>
        <path d="M10.4512 7.83105V6.25293H14.1484V7.83105" fill="white"/>
        <path d="M10.4512 17.5244V19.1025H14.1484V17.5244" fill="white"/>
    </svg>
);

export const LtcIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#BFBBBB"/>
        <path d="M12.51 6L9 11.42L12.51 13.8L13.34 11.9L15.6 11.09L12.51 6ZM10.45 14.14L8 15.3L6 18L15.79 14.47L13.53 14.06L10.45 14.14Z" fill="white"/>
    </svg>
);

export const BnbIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#F0B90B"/>
        <path d="M4.7998 12L7.1998 9.60002L9.5998 12L7.1998 14.4L4.7998 12Z" fill="white"/>
        <path d="M12 7.20001L9.6001 9.60001L12 12L14.4001 9.60001L12 7.20001Z" fill="white"/>
        <path d="M16.8002 12L14.4002 9.60002L12.0002 12L14.4002 14.4L16.8002 12Z" fill="white"/>
        <path d="M12 16.8L9.6001 14.4L7.2001 12L9.6001 12L12 14.4L14.4001 12L16.8001 12L14.4001 14.4L12 16.8Z" fill="white"/>
        <path d="M9.6001 9.60001L7.2001 12L9.6001 14.4L12.0001 12L9.6001 9.60001Z" fill="white"/>
    </svg>
);

export const SolIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="black"/>
        <path d="M6 7.42857H18V6H6V7.42857Z" fill="#00FFA3"/>
        <path d="M6 18H18V16.5714H6V18Z" fill="#00FFA3"/>
        <path d="M6 12.7143H18V11.2857H6V12.7143Z" fill="#00FFA3"/>
    </svg>
);

export const DogeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#C2A633"/>
        <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z" fill="#D7B14D"/>
        <path d="M13.29 15.11L14.93 14.54C15.22 14.44 15.42 14.12 15.39 13.81L14.77 8.35999C14.74 8.04999 14.44 7.82999 14.13 7.85999L12.72 8.00999C12.41 8.03999 12.18 8.32999 12.21 8.63999L12.49 11.23L10.37 9.80999C10.12 9.61999 9.77999 9.64999 9.56999 9.87999L8.14999 11.41C7.94999 11.62 7.94999 11.96 8.14999 12.17L10.7 15.11C10.9 15.33 11.25 15.35 11.47 15.15L13.29 13.62L13.06 15.36C13.03 15.67 13.29 15.94 13.6 15.91L14.07 15.86C14.38 15.82 14.65 15.56 14.61 15.25L14.42 13.88L13.29 15.11Z" fill="#FFFFFF"/>
    </svg>
);


export const UsdIcon: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`${className} bg-green-500 rounded-full flex items-center justify-center`}>
    <span className="text-white font-bold text-xs">$</span>
  </div>
);