/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ActiveTab } from "./types";
import Navigation from "./components/Navigation";
import ExplorerTab from "./components/ExplorerTab";
import CanvasTab from "./components/CanvasTab";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.Canvas); // Default to canvas visual discovery as seen in View 1

  return (
    <div className="h-screen w-screen flex flex-col font-sans select-none overflow-hidden bg-background text-on-surface">
      {/* Top Shared Glass Header panel */}
      <Navigation 
        activeTab={activeTab} 
        onChangeTab={setActiveTab} 
        latencyMs={42} 
        onRefresh={() => {
          // Force active state reload if needed
          console.log("[DrillDown App] Reloading dataset models...");
        }}
      />

      {/* Main interactive Tab Router workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {activeTab === ActiveTab.Canvas && <CanvasTab />}
        {activeTab === ActiveTab.Explorer && <ExplorerTab />}
      </div>

      {/* Persistent global footer datacenter status band */}
      <footer className="h-8 bg-surface-container-highest border-t border-ui-border flex items-center justify-between px-4 font-mono text-[11px] text-on-surface-variant z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-coral animate-pulse" />
            <span>
              {activeTab === ActiveTab.Canvas 
                ? "Vision AI: Analyzing texture vectors..." 
                : activeTab === ActiveTab.Explorer
                ? "Interactive Pipeline model listening..."
                : "System telemetry synchronized active."
              }
            </span>
          </div>
          <div className="w-px h-4 bg-ui-border" />
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[14px]">database</span>
            <span>Index: ShopTheLook_v2</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-on-surface">Latency: 42ms</span>
          <div className="w-px h-4 bg-ui-border" />
          <span>Search: Streaming Results (4/124)</span>
        </div>
      </footer>
    </div>
  );
}

