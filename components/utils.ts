export const formatCurrency = (
  value: number | null | undefined,
  digits: number = 2
): string => {
  if (value === null || value === undefined) return '...';
  // Special case for fees that might be very small
  if (value > 0 && value < 0.01) {
       return `$${value.toFixed(4)}`;
  }
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
};

export const formatLargeNumberCurrency = (value: number | null | undefined): string => {
    if (value === null || value === undefined) return '...';
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
};

export const formatCoinAmount = (value: number | string | null | undefined, digits = 5): string => {
    if (value === null || value === undefined) return '...';
    const numValue = typeof value === 'string' ? parseFloat(value.replace(/,/g, '')) : value;
    if (isNaN(numValue)) return '...';
    
    // Use toLocaleString for larger numbers to add commas for readability
    if (numValue >= 1000) {
        return numValue.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    // Use toFixed for smaller, precise decimal amounts
    return numValue.toFixed(digits);
}

export const truncateAddress = (address: string): string => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
