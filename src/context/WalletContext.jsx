import React, { createContext, useContext, useState, useEffect } from 'react';
import { isConnected, requestAccess, getAddress } from '@stellar/freighter-api';
import { Horizon } from 'stellar-sdk';

const WalletContext = createContext();

export const useWallet = () => useContext(WalletContext);

const TESTNET_URL = 'https://horizon-testnet.stellar.org';
const server = new Horizon.Server(TESTNET_URL);

export const WalletProvider = ({ children }) => {
    const [walletAddress, setWalletAddress] = useState("");
    const [isWalletInstalled, setIsWalletInstalled] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [balance, setBalance] = useState("0");

    const fetchBalance = async (publicKey) => {
        if (!publicKey) return;
        try {
            const account = await server.loadAccount(publicKey);
            // Find the native asset (XLM)
            const xlmBalance = account.balances.find((b) => b.asset_type === 'native');
            setBalance(xlmBalance ? xlmBalance.balance : "0");
        } catch (error) {
            console.error("Error fetching balance:", error);
            // If account doesn't exist on testnet, balance is 0 effectively
            setBalance("0");
        }
    };

    useEffect(() => {
        const checkConnection = async () => {
            try {
                const installed = await isConnected();
                setIsWalletInstalled(installed);

                if (installed) {
                    // Try to get address silently if already allowed
                    try {
                        const addr = await getAddress();
                        if (addr && addr.address) {
                            setWalletAddress(addr.address);
                            fetchBalance(addr.address);
                        }
                    } catch (e) {
                        // Not authorized yet, ignored
                    }
                }
            } catch (error) {
                console.error("Error checking wallet connection:", error);
            } finally {
                setIsLoading(false);
            }
        };

        checkConnection();
    }, []);

    const connectWallet = async () => {
        setIsLoading(true);
        try {
            const installed = await isConnected();
            if (!installed) {
                alert("Freighter wallet is not installed!");
                setIsLoading(false);
                return;
            }

            // requestAccess returns the address if approved
            const accessObj = await requestAccess();

            if (accessObj && !accessObj.error) {
                // The address might be directly returned or in an object depending on version, 
                // but checking types definition it seems strictly returns { address, error } now or string in older.
                // safe check:
                const key = typeof accessObj === 'string' ? accessObj : accessObj.address;

                if (key) {
                    setWalletAddress(key);
                    await fetchBalance(key);
                }
            } else if (accessObj.error) {
                console.error("User refused access:", accessObj.error);
                alert("User refused access to Freighter.");
            }
        } catch (error) {
            console.error("Failed to connect wallet:", error);
            alert(`Connection failed: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const disconnectWallet = () => {
        setWalletAddress("");
        setBalance("0");
    };

    // Poll balance and check for account changes every 3 seconds
    useEffect(() => {
        let interval;
        if (walletAddress) {
            interval = setInterval(async () => {
                // 1. Fetch balance for current address
                fetchBalance(walletAddress);

                // 2. Check if Freighter account has changed
                try {
                    const addrObj = await getAddress();
                    if (addrObj && addrObj.address && addrObj.address !== walletAddress) {
                        console.log("Account changed in Freighter. Updating...", addrObj.address);
                        setWalletAddress(addrObj.address);
                        fetchBalance(addrObj.address);
                    }
                } catch (e) {
                    // Ignored
                }
            }, 3000); // 3 seconds interval
        }
        return () => clearInterval(interval);
    }, [walletAddress]);

    return (
        <WalletContext.Provider
            value={{
                walletAddress,
                isWalletInstalled,
                isLoading,
                balance,
                connectWallet,
                disconnectWallet,
                fetchBalance,
            }}
        >
            {children}
        </WalletContext.Provider>
    );
};
