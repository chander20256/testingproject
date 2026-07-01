'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Wallet } from 'lucide-react';

export function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-bg-card)]/50 backdrop-blur-xl sticky top-0 z-40">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="relative h-10 w-10">
            <Image 
              src="/icons/dedlyfi.png" 
              alt="DedlyFi Logo" 
              fill
              sizes="40px"
              className="object-contain"
            />
          </div>
          <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            DedlyFi
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2 bg-black/20 p-1.5 rounded-xl border border-white/5">
          <Link 
            href="/" 
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive('/') 
                ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-blue-500/20' 
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            Stake
          </Link>
          <Link 
            href="/positions" 
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive('/positions') 
                ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-blue-500/20' 
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white/5'
            }`}
          >
            <Wallet className="h-4 w-4" />
            My Positions
          </Link>
        </nav>

        <ConnectButton.Custom>
          {({
            account,
            chain,
            openAccountModal,
            openChainModal,
            openConnectModal,
            authenticationStatus,
            mounted,
          }) => {
            const ready = mounted && authenticationStatus !== 'loading';
            const connected =
              ready &&
              account &&
              chain &&
              (!authenticationStatus ||
                authenticationStatus === 'authenticated');

            return (
              <div
                {...(!ready && {
                  'aria-hidden': true,
                  'style': {
                    opacity: 0,
                    pointerEvents: 'none',
                    userSelect: 'none',
                  },
                })}
              >
                {(() => {
                  if (!connected) {
                    return (
                      <button 
                        onClick={openConnectModal} 
                        type="button" 
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 active:scale-95"
                      >
                        Connect Wallet
                      </button>
                    );
                  }

                  if (chain.unsupported) {
                    return (
                      <button 
                        onClick={openChainModal} 
                        type="button" 
                        className="bg-red-500 hover:bg-red-600 text-white font-medium text-sm px-4 py-2.5 rounded-xl transition-all shadow-md shadow-red-500/10 active:scale-95"
                      >
                        Wrong Network
                      </button>
                    );
                  }

                  return (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={openChainModal}
                        type="button"
                        className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium px-3.5 py-2.5 rounded-xl transition-all"
                      >
                        {chain.hasIcon && chain.iconUrl && (
                          <img
                            alt={chain.name ?? 'Chain icon'}
                            src={chain.iconUrl}
                            className="w-4 h-4 object-contain"
                          />
                        )}
                        {chain.name}
                      </button>

                      <button 
                        onClick={openAccountModal} 
                        type="button" 
                        className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-medium px-3.5 py-2.5 rounded-xl transition-all active:scale-95"
                      >
                        {account.displayName}
                      </button>
                    </div>
                  );
                })()}
              </div>
            );
          }}
        </ConnectButton.Custom>
      </div>

      {/* Floating Bottom Navigation for Mobile Devices */}
      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 bg-black/60 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10 shadow-2xl">
        <Link 
          href="/" 
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            isActive('/') 
              ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-blue-500/20' 
              : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white/5'
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          Stake
        </Link>
        <Link 
          href="/positions" 
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
            isActive('/positions') 
              ? 'bg-[var(--color-primary)] text-white shadow-lg shadow-blue-500/20' 
              : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-white/5'
          }`}
        >
          <Wallet className="h-4 w-4" />
          Positions
        </Link>
      </nav>
    </header>
  );
}
