import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { StrKey, TransactionBuilder, Networks, Asset, Operation, Horizon } from 'stellar-sdk';
import { signTransaction, getNetwork } from '@stellar/freighter-api';
import { Send, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

const TESTNET_URL = 'https://horizon-testnet.stellar.org';
const server = new Horizon.Server(TESTNET_URL);
const TESTNET_PASSPHRASE = 'Test SDF Network ; September 2015';

const SendForm = () => {
    const { walletAddress, fetchBalance } = useWallet();
    const [destination, setDestination] = useState('');
    const [amount, setAmount] = useState('');
    const [status, setStatus] = useState('idle'); // idle, signing, submitting, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [txHash, setTxHash] = useState('');

    const validateAddress = (addr) => {
        return StrKey.isValidEd25519PublicKey(addr);
    };

    const handleSend = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setTxHash('');

        if (!walletAddress) {
            setErrorMessage("Wallet not connected");
            return;
        }

        if (!validateAddress(destination)) {
            setErrorMessage("Invalid Stellar address");
            return;
        }

        if (!amount || parseFloat(amount) <= 0) {
            setErrorMessage("Invalid amount");
            return;
        }

        // Check Freighter Network
        try {
            const networkDetails = await getNetwork();
            const currentNetwork = typeof networkDetails === 'string' ? networkDetails : networkDetails?.network;

            if (currentNetwork !== "TESTNET") {
                setErrorMessage("Please switch Freighter wallet to TESTNET!");
                return;
            }
        } catch (e) {
            console.warn("Could not verify network:", e);
        }

        setStatus('signing');

        try {
            const sourceAccount = await server.loadAccount(walletAddress);

            const tx = new TransactionBuilder(sourceAccount, {
                fee: '100', // minimun fee
                networkPassphrase: Networks.TESTNET,
            })
                .addOperation(Operation.payment({
                    destination: destination,
                    asset: Asset.native(),
                    amount: amount.toString(),
                }))
                .setTimeout(30)
                .build();

            // Sign the transaction
            // FIX: Using both network and networkPassphrase to ensure explicit network selection across API versions
            let signedTxResponse = await signTransaction(tx.toXDR(), {
                network: "TESTNET",
                networkPassphrase: Networks.TESTNET,
            });

            console.log("Signed TX Response:", signedTxResponse);

            if (!signedTxResponse) {
                throw new Error("User canceled the transaction");
            }

            // Handle freighter-api variations
            let signedXdr = signedTxResponse;
            if (typeof signedTxResponse === 'object') {
                if (signedTxResponse.error) {
                    throw new Error(signedTxResponse.error);
                }
                if (signedTxResponse.signedTxXdr) {
                    signedXdr = signedTxResponse.signedTxXdr;
                }
            }

            if (typeof signedXdr !== 'string') {
                throw new Error("Failed to sign transaction: Invalid response");
            }

            setStatus('submitting');

            // Reconstruct transaction with the exact same passphrase
            const txToSubmit = TransactionBuilder.fromXDR(signedXdr, TESTNET_PASSPHRASE);
            const txResult = await server.submitTransaction(txToSubmit);

            console.log(txResult);
            setTxHash(txResult.hash);
            setStatus('success');
            setDestination('');
            setAmount('');
            fetchBalance(walletAddress); // Update balance
        } catch (error) {
            console.error("Transaction failed:", error);

            // Stellar specific error parsing
            let msg = error.message || "Transaction failed";
            if (error.response && error.response.data && error.response.data.extras && error.response.data.extras.result_codes) {
                msg = `Transaction failed: ${error.response.data.extras.result_codes.transaction}`;
            }

            setStatus('error');
            setErrorMessage(msg);
        }
    };

    if (!walletAddress) return null;

    return (
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 w-full max-w-md mx-auto">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Send size={20} /> Send XLM
            </h3>

            <form onSubmit={handleSend} className="space-y-4">
                <div>
                    <label className="block text-gray-400 text-sm font-medium mb-1">Destination Address</label>
                    <input
                        type="text"
                        placeholder="G..."
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm"
                    />
                </div>

                <div>
                    <label className="block text-gray-400 text-sm font-medium mb-1">Amount (XLM)</label>
                    <input
                        type="number"
                        placeholder="0.0"
                        step="0.0000001"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                </div>

                {errorMessage && (
                    <div className="bg-red-900/30 border border-red-800 text-red-300 px-4 py-3 rounded-lg text-sm flex items-start gap-2">
                        <AlertCircle size={16} className="mt-0.5 shrink-0" />
                        <span>{errorMessage}</span>
                    </div>
                )}

                {status === 'success' && (
                    <div className="bg-green-900/30 border border-green-800 text-green-300 px-4 py-3 rounded-lg text-sm flex items-start gap-2 break-all">
                        <CheckCircle size={16} className="mt-0.5 shrink-0" />
                        <div>
                            <p className="font-bold">Transaction Sent!</p>
                            <a
                                href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-green-200 block mt-1"
                            >
                                View on Explorer
                            </a>
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={status === 'signing' || status === 'submitting'}
                    className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center gap-2 ${(status === 'signing' || status === 'submitting') ? 'opacity-70 cursor-wait' : ''
                        }`}
                >
                    {status === 'signing' ? (
                        <>
                            <Loader2 size={18} className="animate-spin" /> Check Wallet...
                        </>
                    ) : status === 'submitting' ? (
                        <>
                            <Loader2 size={18} className="animate-spin" /> Submitting...
                        </>
                    ) : (
                        'Send Transaction'
                    )}
                </button>
            </form>
        </div>
    );
};

export default SendForm;
