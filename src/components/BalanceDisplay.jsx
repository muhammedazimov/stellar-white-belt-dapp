import React from 'react';
import { useWallet } from '../context/WalletContext';
import { RefreshCw } from 'lucide-react';

const BalanceDisplay = () => {
    const { walletAddress, balance, fetchBalance, isLoading } = useWallet();

    if (!walletAddress) return null;

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 w-full max-w-md mx-auto mb-6">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Available Balance</h3>
                <button
                    onClick={() => fetchBalance(walletAddress)}
                    className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-700 disabled:opacity-50"
                    title="Refresh Balance"
                    disabled={isLoading}
                >
                    <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
                </button>
            </div>
            <div className="flex items-baseline gap-2">
                {isLoading && balance === "0" ? (
                    <div className="h-10 w-32 bg-gray-700 animate-pulse rounded my-1"></div>
                ) : (
                    <>
                        <span className="text-4xl font-bold text-white tracking-tight">{balance}</span>
                        <span className="text-xl text-blue-400 font-medium">XLM</span>
                    </>
                )}
            </div>
            <div className="mt-2 text-xs text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Stellar Testnet
            </div>
        </div>
    );
};

export default BalanceDisplay;
