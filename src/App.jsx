
import { WalletProvider } from './context/WalletContext';
import ConnectButton from './components/ConnectButton';
import BalanceDisplay from './components/BalanceDisplay';
import SendForm from './components/SendForm';
import { Rocket } from 'lucide-react';

function App() {
  return (
    <WalletProvider>
      <div className="min-h-screen w-full bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 z-[-2] h-screen w-screen bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        <div className="absolute top-0 z-[-1] w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

        <header className="border-b border-white/5 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
            <div className="flex items-center gap-3 group cursor-default">
              <div className="p-2.5 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
                <Rocket className="text-white fill-white/20" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">Stellar Quest</h1>
                <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">White Belt Edition</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center mb-16 space-y-4 max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent pb-2">
              Send XLM on Testnet
            </h2>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
              Experience the speed of Stellar. Connect your Freighter wallet to manage assets and execute transactions in real-time.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Stats & Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-1 shadow-2xl">
                <BalanceDisplay />
              </div>

              <div className="bg-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  Quick Start Guide
                </h3>
                <ul className="space-y-4 text-slate-400 text-sm leading-relaxed">
                  <li className="flex gap-3">
                    <span className="flex-none w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 border border-white/5">1</span>
                    <span>Ensure your Freighter wallet is switched to <strong>Testnet</strong> in settings.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-none w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 border border-white/5">2</span>
                    <span>Fund your account using <a href="https://laboratory.stellar.org/#account-creator?network=test" target="_blank" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition-colors">Stellar Laboratory's Friendbot</a>.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-none w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 border border-white/5">3</span>
                    <span>Enter a destination address and amount to send your first transaction.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Action Form */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-purple-500/20 blur-3xl rounded-full opacity-20 pointer-events-none"></div>
              <SendForm />
            </div>
          </div>
        </main>

        <footer className="border-t border-white/5 mt-auto bg-slate-950/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <p>&copy; {new Date().getFullYear()} Stellar DApp.</p>
              <span className="hidden md:block w-1 h-1 rounded-full bg-slate-700"></span>
              <p>Built on Stellar Testnet</p>
            </div>

            <p className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Operational
            </p>
          </div>
        </footer>
      </div>
    </WalletProvider>
  );
}

export default App;
