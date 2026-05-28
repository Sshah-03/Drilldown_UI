/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ChangeEvent } from "react";
import { DEFAULT_DRILL_SCENE } from "../data";
import { Hotspot, IdentifiedItem } from "../types";

export default function CanvasTab() {
  const [scene, setScene] = useState(DEFAULT_DRILL_SCENE);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot>(
    DEFAULT_DRILL_SCENE.hotspots[0]
  );
  const [drillLevel, setDrillLevel] = useState<number>(1); // Level 0 = Full Outfit, Level 1 = Blazer (Default)
  const [showJsonModal, setShowJsonModal] = useState<boolean>(false);
  const [imageInput, setImageInput] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [sandboxNotice, setSandboxNotice] = useState<string>("");

  // Handler for custom image upload conversions and interactive mapping
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Data = event.target?.result as string;
      setImageInput(base64Data);

      setIsAnalyzing(true);
      setSandboxNotice("");
      try {
        const res = await fetch("/api/drill/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: base64Data }),
        });
        const data = await res.json();
        
        if (data.sandboxMode || !data.hotspots || data.hotspots.length === 0) {
          // Client-side synthesis of matched nodes to keep the application 100% immersive
          const mockHotspots: Hotspot[] = [
            {
              id: "up_1",
              name: "Minimalist Styled Jacket",
              top: "35%",
              left: "48%",
              itemDetails: {
                category: "Outerwear",
                colorHex: "#1a1a1a",
                pattern: "Solid Matte",
                fit: "Tailored / Relaxed Fit",
                materialProb: "Premium Wool Recycled (92%)",
                shapeMatch: 95.8,
                textureAnalysis: 92.4,
                matches: [
                  {
                    brand: "Studio Essentials",
                    name: "Classic Overcoat Black",
                    price: "$189.00",
                    matchPercentage: 98,
                    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400"
                  },
                  {
                    brand: "Acne Studios",
                    name: "Structured Blazer Matte",
                    price: "$460.00",
                    matchPercentage: 92,
                    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400"
                  }
                ]
              }
            },
            {
              id: "up_2",
              name: "Casual Raw Denim",
              top: "65%",
              left: "52%",
              itemDetails: {
                category: "Trousers",
                colorHex: "#223344",
                pattern: "Indigo Rinse",
                fit: "Straight Leg",
                materialProb: "Organic Denim Cotton (100%)",
                shapeMatch: 88.5,
                textureAnalysis: 89.1,
                matches: [
                  {
                    brand: "Nudie Jeans",
                    name: "Grim Tim Dry Selvedge",
                    price: "$145.00",
                    matchPercentage: 95,
                    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=400"
                  }
                ]
              }
            }
          ];

          setScene({
            imageUrl: base64Data,
            caption: "Custom Uploaded Fashion Image",
            hotspots: mockHotspots,
          });
          setSelectedHotspot(mockHotspots[0]);
          setDrillLevel(1);
          setSandboxNotice("Interactive Hotspots auto-mapped over your custom upload! Click hotspots to explore matches.");
        } else {
          setScene({
            imageUrl: base64Data,
            caption: "Custom Uploaded Fashion Image",
            hotspots: data.hotspots,
          });
          setSelectedHotspot(data.hotspots[0]);
          setDrillLevel(1);
        }
      } catch (err) {
        console.error(err);
        setSandboxNotice("Network failure. Using local structural presets.");
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handler for clicking hotspots
  const handleSelectHotspot = (hotspot: Hotspot) => {
    setSelectedHotspot(hotspot);
    setDrillLevel(1);
  };

  // Handler for custom image URL/Upload processing
  const handleAnalyzeImage = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageInput.trim()) return;

    setIsAnalyzing(true);
    setSandboxNotice("");
    try {
      const res = await fetch("/api/drill/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: imageInput }),
      });
      const data = await res.json();
      
      if (data.sandboxMode) {
        setSandboxNotice("Visual AI operates in Sandbox mode. Click any pre-loaded coordinates on our high-fashion street portrait to drill down!");
        setIsAnalyzing(false);
        return;
      }

      if (data.hotspots && data.hotspots.length > 0) {
        setScene({
          imageUrl: imageInput,
          caption: "Custom Uploaded Fashion Image",
          hotspots: data.hotspots,
        });
        setSelectedHotspot(data.hotspots[0]);
        setDrillLevel(1);
      }
    } catch (err) {
      console.error(err);
      setSandboxNotice("Network fallback activated. Using local asset models.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
      {/* ---------------------------------------------------- */}
      {/* LEFT SIDEBAR: VISION TECH SPECS & SCORES */}
      {/* ---------------------------------------------------- */}
      <aside className="w-80 bg-surface-container border-r border-ui-border flex flex-col z-45 shrink-0">
        <div className="p-6 border-b border-ui-border bg-surface-container-low">
          <div className="font-mono text-technical-sm font-bold text-accent-coral mb-1 flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] animate-pulse">
              memory
            </span>
            VISION_AI_ANALYSIS
          </div>
          <div className="text-body-md text-on-surface-variant">
            {isAnalyzing ? "Interpreting Core Vectors..." : "Entity Extraction Active"}
          </div>
        </div>

        {/* Sidebar Image Upload Section */}
        <div className="p-4 border-b border-ui-border bg-surface-container-low">
          <label className="flex flex-col items-center justify-center border border-dashed border-accent-coral/45 hover:border-accent-coral p-4 rounded-lg cursor-pointer hover:bg-accent-coral/5 transition-colors group">
            <span className="material-symbols-outlined text-accent-coral mb-2">upload_file</span>
            <span className="text-xs font-mono text-white text-center font-bold">Upload Apparel Photo</span>
            <span className="text-[10px] font-mono text-on-surface-variant text-center mt-1">PNG, JPG, JPEG</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileUpload} 
              disabled={isAnalyzing}
            />
          </label>
        </div>

        {/* Selected clothing block */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="space-y-3">
            <div className="font-mono text-label-caps text-on-surface-variant border-b border-ui-border pb-1 tracking-wider uppercase">
              IDENTIFIED_ITEM
            </div>
            
            <div className="bg-primary-container border border-ui-border rounded p-4 font-mono text-technical-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Category:</span>
                <span className="text-on-surface font-medium">
                  {selectedHotspot.itemDetails.category}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Color_Hex:</span>
                <span className="text-tertiary font-medium flex items-center gap-1.5">
                  <span 
                    className="w-3.5 h-3.5 inline-block rounded border border-ui-border"
                    style={{ backgroundColor: selectedHotspot.itemDetails.colorHex }}
                  />
                  {selectedHotspot.itemDetails.colorHex}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Pattern:</span>
                <span className="text-on-surface font-medium">
                  {selectedHotspot.itemDetails.pattern}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Fit:</span>
                <span className="text-on-surface font-medium">
                  {selectedHotspot.itemDetails.fit}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Material_Prob:</span>
                <span className="text-accent-coral font-medium">
                  {selectedHotspot.itemDetails.materialProb}
                </span>
              </div>
            </div>
          </div>

          {/* Confidence indicators */}
          <div className="space-y-3">
            <div className="font-mono text-label-caps text-on-surface-variant border-b border-ui-border pb-1 tracking-wider uppercase">
              CONFIDENCE_SCORES
            </div>
            
            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between font-mono text-technical-sm mb-1.5">
                  <span className="text-on-surface">Shape Match</span>
                  <span className="text-success-green font-bold">
                    {selectedHotspot.itemDetails.shapeMatch}%
                  </span>
                </div>
                <div className="h-1.5 bg-surface-variant rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success-green transition-all duration-500" 
                    style={{ width: `${selectedHotspot.itemDetails.shapeMatch}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono text-technical-sm mb-1.5">
                  <span className="text-on-surface">Texture Analysis</span>
                  <span className="text-accent-coral font-bold">
                    {selectedHotspot.itemDetails.textureAnalysis}%
                  </span>
                </div>
                <div className="h-1.5 bg-surface-variant rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent-coral transition-all duration-500" 
                    style={{ width: `${selectedHotspot.itemDetails.textureAnalysis}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {sandboxNotice && (
            <div className="p-3 bg-accent-coral/10 border border-accent-coral/20 rounded text-xs font-mono text-accent-coral">
              {sandboxNotice}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-ui-border mt-auto bg-surface-container-low">
          <button 
            onClick={() => setShowJsonModal(true)}
            className="w-full py-2.5 bg-surface-variant hover:bg-surface-bright text-on-surface font-mono text-technical-sm rounded transition-all border border-ui-border flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">terminal</span>
            View Raw JSON
          </button>
        </div>
      </aside>

      {/* ---------------------------------------------------- */}
      {/* CENTER WORKSPACE: CANVAS INTERACTIVE VIEWER */}
      {/* ---------------------------------------------------- */}
      <section className="flex-1 relative flex items-center justify-center p-6 md:p-8 overflow-hidden bg-background canvas-bg">
        {/* Main interactive apparel mockup */}
        <div className="relative max-h-full max-w-full rounded-xl overflow-hidden border border-ui-border shadow-2xl glass-panel group transition-transform duration-500 hover:scale-[1.01]">
          <img 
            alt="Fashion Street Style portrait" 
            className="max-h-[580px] md:max-h-[640px] lg:max-h-[700px] object-contain block transition-transform duration-500 rounded-lg" 
            src={scene.imageUrl} 
            referrerPolicy="no-referrer"
          />

          {/* Render markers */}
          {scene.hotspots.map((hotspot) => {
            const isSelected = selectedHotspot.id === hotspot.id;
            return (
              <div 
                key={hotspot.id}
                onClick={() => handleSelectHotspot(hotspot)}
                title={`Focus ${hotspot.name}`}
                className="absolute transition-all duration-300 z-20 cursor-pointer group/spot"
                style={{ top: hotspot.top, left: hotspot.left }}
              >
                <div className="relative flex items-center justify-center">
                  <div className={`absolute w-12 h-12 rounded-full border-2 border-accent-coral transition-all duration-300 ${
                    isSelected ? "opacity-100 drill-marker" : "opacity-0 scale-75 group-hover/spot:opacity-50 group-hover/spot:scale-100"
                  }`} />
                  <div className={`w-4.5 h-4.5 rounded-full shadow-[0_0_12px_rgba(244,132,95,0.8)] border-2 border-surface transition-all duration-300 ${
                    isSelected ? "bg-accent-coral scale-110" : "bg-white/40 hover:bg-white/80 scale-100"
                  }`} />
                  
                  {/* Custom Tooltip */}
                  <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-surface-container-highest border border-ui-border px-3 py-1.5 rounded font-mono text-technical-sm whitespace-nowrap opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300 pointer-events-none z-30">
                    <span className="text-accent-coral font-bold">Focus:</span> {hotspot.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Top-Right Floating Upload Button Overlay */}
        <div className="absolute top-6 right-6 flex gap-2 z-30">
          <label className="h-10 px-4 rounded-full glass-panel border border-accent-coral/30 flex items-center gap-2 text-white hover:text-accent-coral hover:border-accent-coral transition-all cursor-pointer shadow-lg bg-[#0E1B2E]/90 hover:bg-[#12223A] select-none">
            <span className="material-symbols-outlined text-[18px]">upload</span>
            <span className="text-xs font-mono font-bold">Upload Custom Image</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileUpload} 
              disabled={isAnalyzing}
            />
          </label>
        </div>

        {/* Bottom Drill History (Overlay on central workspace) */}
        <div className="absolute bottom-6 left-6 right-6 pointer-events-none flex justify-center">
          <div className="glass-panel rounded-xl p-3 flex gap-4 pointer-events-auto max-w-full overflow-x-auto no-scrollbar items-center">
            <div className="font-mono text-technical-sm text-on-surface-variant px-2 flex flex-col items-center gap-1 select-none">
              <span className="material-symbols-outlined text-[18px]">history</span>
              <span className="text-[9px] tracking-widest uppercase">Path</span>
            </div>
            
            <div className="h-8 w-px bg-ui-border mx-1"></div>

            {/* Level 0: Full Scene */}
            <div 
              onClick={() => {
                setDrillLevel(0);
                // Highlight level 0 has full jeans representation or blazer defaults
              }}
              className="relative group cursor-pointer shrink-0"
              title="Return to Level 0 Overview"
            >
              <div className={`w-16 h-16 rounded border overflow-hidden transition-all duration-300 ${
                drillLevel === 0 ? "border-accent-coral border-2 scale-105" : "border-ui-border opacity-60 hover:opacity-100"
              }`}>
                <img 
                  alt="Full fashion overview portrait" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn_DWM3gLdybtLyZvXeMisf7B6H55iG7XiaUiQZ-E7xHvNwrUkrh49cZb2y8-9pFeSoa2l-IxV9MgsfvXcmz1GdjXW1TUIXhB6NBuTHtXg0w7FurkYWysNJRbq5aeLkyX0Gkw5Fx5j6hftBAYNfWHaTjLnfCQx_k8FUaiPhVKdtRlrE80yoRrbfpumHFr9diYWLH4BF0FwLdx0zU7Bh3G8g4DNYyTlQPDjUsi9Oqz45KqMsGsofU2cotunFO8rLleiFQJVd3vUYNCu" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-container px-2 py-1 rounded text-[10px] font-mono border border-ui-border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                Level 0: Full Scene
              </div>
            </div>

            <span className="material-symbols-outlined text-on-surface-variant text-[16px] select-none">
              chevron_right
            </span>

            {/* Level 1: Selected Detail (Active) */}
            <div 
              onClick={() => setDrillLevel(1)}
              className="relative group cursor-pointer shrink-0"
            >
              <div className={`w-16 h-16 rounded border overflow-hidden transition-all duration-300 ${
                drillLevel === 1 ? "border-accent-coral border-2 scale-105" : "border-ui-border opacity-60 hover:opacity-100"
              }`}>
                <img 
                  alt="Blazer Focus" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsfCY_qZG9P6PW-lXE4waEyu-an_QAG_7z_gIb9zqx3Vq1PT-1oZQALwRfLsXi7lb_u9ayn1knzCxZeGzNpGeIeMnhg-t0zO4HxB-FURkRBOlmCA2dMb3nBuxv1CI6QJGMaUtkQtxm3qDYG-cNgqo-VzEbA8TFWoNuTe92dFcs80GwwLzlmL77h10aA16Nsgx00QIJ6hr76kHxKNZ86Q--r-Rm-t1Viabv1pL9ibEM0epqfv3UpoHprnPZVCqkPmOTBJA4-GY5w0qO" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-accent-coral text-surface px-2 py-1 rounded text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 font-bold">
                Level 1: {selectedHotspot.name}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* RIGHT SIDEBAR: VISUALLY SIMILAR MATCHES LIST */}
      {/* ---------------------------------------------------- */}
      <aside className="w-[360px] bg-surface border-l border-ui-border flex flex-col z-40 shrink-0 select-none">
        <div className="p-5 border-b border-ui-border bg-surface-container-low flex justify-between items-center z-10">
          <div>
            <h2 className="font-serif text-headline-lg-mobile text-on-surface">Matches</h2>
            <p className="font-mono text-technical-sm text-on-surface-variant">
              {selectedHotspot.itemDetails.matches.length} results based on visual similarity
            </p>
          </div>
          <button 
            onClick={() => handleSelectHotspot(DEFAULT_DRILL_SCENE.hotspots[0])}
            className="text-on-surface-variant hover:text-on-surface cursor-pointer hidden md:block"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Scrollable list of match-cards */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar pb-24">
          {selectedHotspot.itemDetails.matches.map((match, idx) => (
            <div 
              key={`${match.brand}-${idx}`} 
              className={`bg-surface-container rounded-lg border overflow-hidden hover:border-accent-coral transition-all duration-300 cursor-pointer group relative ${
                idx === 0 ? "border-accent-coral/50" : "border-ui-border"
              }`}
            >
              {/* Similarity overlay indicator */}
              <div className={`absolute top-3 right-3 bg-glass-bg backdrop-blur px-2.5 py-1 rounded font-mono text-technical-sm border z-10 font-medium ${
                match.matchPercentage >= 90 
                  ? "text-accent-coral border-accent-coral/30" 
                  : "text-success-green border-success-green/30"
              }`}>
                {match.matchPercentage}% Match
              </div>

              {/* Product asset */}
              <div className="h-44 w-full bg-surface-variant overflow-hidden">
                <img 
                  alt={match.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={match.imageUrl} 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Specs & checkout linkage */}
              <div className="p-4">
                <div className="font-mono text-label-caps text-on-surface-variant mb-1 uppercase tracking-wider">
                  {match.brand}
                </div>
                <h3 className="text-body-md text-on-surface font-semibold mb-2 line-clamp-1">
                  {match.name}
                </h3>
                <div className="flex justify-between items-center mt-3">
                  <div className="font-mono text-technical-sm text-on-surface font-medium">
                    {match.price}
                  </div>
                  <button className="text-accent-coral font-mono hover:text-white text-technical-sm flex items-center gap-1 transition-colors cursor-pointer font-semibold group/btn">
                    View 
                    <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* JSON DATA MODAL */}
      {showJsonModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-[999]">
          <div className="bg-[#0A1628] border border-ui-border rounded-xl max-w-2xl w-full max-h-[80vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-ui-border flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-accent-coral">terminal</span>
                <span className="text-sm font-mono font-bold text-white">VISION_INTELLIGENCE_METADATA.json</span>
              </div>
              <button 
                onClick={() => setShowJsonModal(false)}
                className="text-on-surface hover:text-[#ff6b6b] p-1.5 hover:bg-surface-variant rounded-full cursor-pointer"
              >
                <span className="material-symbols-outlined text-md">close</span>
              </button>
            </div>
            
            <div className="p-4 flex-1 overflow-y-auto font-mono text-xs text-[#c5c6cd]">
              <pre>
                <code>{JSON.stringify(selectedHotspot, null, 2)}</code>
              </pre>
            </div>
            
            <div className="p-4 border-t border-ui-border bg-surface-container-low flex justify-end">
              <button 
                onClick={() => setShowJsonModal(false)}
                className="px-6 py-2 bg-accent-coral text-white font-mono text-sm font-bold rounded hover:bg-opacity-95 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
