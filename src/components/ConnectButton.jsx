import React from 'react';
import { useWallet } from '../context/WalletContext';

const ConnectButton = () => {
    const { walletAddress, connectWallet, disconnectWallet, isLoading, isWalletInstalled } = useWallet();

    if (!isWalletInstalled) {
        return (
            <button
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded transition-colors flex items-center gap-2"
                onClick={() => window.open('https://www.freighter.app/', '_blank')}
            >
                Install Freighter Wallet
            </button>
        );
    }

    if (walletAddress) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-sm font-mono text-gray-300 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
                    {walletAddress.slice(0, 4)}...{walletAddress.slice(-4)}
                </span>
                <button
                    onClick={disconnectWallet}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                    Disconnect
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={connectWallet}
            disabled={isLoading}
            className={`bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
        >
            {isLoading ? 'Connecting...' : 'Connect Freighter'}
        </button>
    );
};

export default ConnectButton;
