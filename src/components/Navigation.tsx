/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ActiveTab } from "../types";

interface NavigationProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  latencyMs?: number;
  onRefresh?: () => void;
}

export default function Navigation({
  activeTab,
  onChangeTab,
  latencyMs = 42,
  onRefresh,
}: NavigationProps) {
  return (
    <nav className="bg-glass-bg text-primary backdrop-blur-xl border-b border-ui-border shadow-[0_4px_20px_0_rgba(0,0,0,0.15)] flex justify-between items-center px-6 md:px-8 w-full h-16 z-50 sticky top-0">
      <div className="flex items-center gap-8">
        <div 
          className="font-serif text-accent-coral text-[24px] font-bold tracking-tight cursor-pointer flex items-center gap-2 select-none"
          onClick={() => onChangeTab(ActiveTab.Explorer)}
        >
          <span className="material-symbols-outlined text-[28px] text-accent-coral align-middle">
            explore_nearby
          </span>
          DrillDown
        </div>
        
        <div className="hidden md:flex gap-6 items-center h-full pt-1">
          {[ActiveTab.Explorer, ActiveTab.Canvas].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                id={`tab-${tab.toLowerCase()}`}
                onClick={() => onChangeTab(tab)}
                className={`text-body-md font-sans pb-1 transition-all duration-300 relative ${
                  isActive
                    ? "text-accent-coral font-bold border-b-2 border-accent-coral"
                    : "text-on-surface-variant hover:text-secondary"
                }`}
              >
                {tab}
                {isActive && (
                  <span className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-accent-coral" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 text-primary">
        <button 
          onClick={onRefresh}
          className="text-on-surface-variant hover:text-secondary transition-standard p-2 rounded-full hover:bg-surface-variant flex items-center justify-center cursor-pointer"
          title="Refresh Active Dataset"
        >
          <span className="material-symbols-outlined text-[20px]">refresh</span>
        </button>
        
        <button 
          className="text-on-surface-variant hover:text-secondary transition-standard p-2 rounded-full hover:bg-surface-variant flex items-center justify-center cursor-pointer"
          title="Dashboard System Settings"
        >
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>
        
        <div className="h-8 w-px bg-ui-border mx-1 hidden sm:block"></div>
        
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-surface-variant overflow-hidden border border-ui-border">
            <img 
              alt="User profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyquOvwUJhi8NKSMKYvPXSMl5mOfBqSh2lEqSfqoh6Q8xUTJdLCGMptnxH-A_j1-BlnHjeMzL6iV9nDh2g3ArOw3KqFGREK2cK4VeqHxlZc497PWOkrXD6o6ETIEYSZmjuMJuRdrdsu9F03HG6XcrSjh0qqNFzu2eS4BR64HrwJgVOX6hdi58eNNsSfvxFxLP214nN-gT6IRY9UwpnLLBIQ7ibMpNoP0EZNVqhSQ3C3GqZAHgqPSqD4pY_fuBf2u0qSFaR2s5kZX2O" 
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-mono font-medium text-white">sshah@griddynamics.com</span>
            <span className="text-[10px] text-success-green font-mono">Status: Connected</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
