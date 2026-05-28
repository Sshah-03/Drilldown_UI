/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, ChangeEvent } from "react";
import { PIPELINE_TEMPLATES } from "../data";
import { ExplorationPipeline } from "../types";

export default function ExplorerTab() {
  const [topicInput, setTopicInput] = useState<string>("");
  const [activePipeline, setActivePipeline] = useState<ExplorationPipeline>(
    PIPELINE_TEMPLATES["how volcanoes work"]
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [sandboxWarning, setSandboxWarning] = useState<string>("");

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileReader = new FileReader();
    fileReader.onload = async (event) => {
      const base64Data = event.target?.result as string;
      if (!base64Data) return;

      setIsLoading(true);
      setErrorMessage("");
      setSandboxWarning("");

      try {
        const res = await fetch("/api/pipeline/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: base64Data }),
        });

        if (!res.ok) {
          throw new Error("Pipeline compilation response failure.");
        }

        const data = await res.json();
        setActivePipeline(data);
        setTopicInput(data.topic || "Uploaded Image Process");
        if (data.sandboxWarning) {
          setSandboxWarning(data.sandboxWarning);
        } else {
          setSandboxWarning("Live systems visualization pipeline compiled from uploaded photo!");
        }
      } catch (err: any) {
        console.error(err);
        setErrorMessage(err.message || "Failed to compile visual context via pipeline service.");
      } finally {
        setIsLoading(false);
      }
    };
    fileReader.readAsDataURL(file);
  };

  const handleGeneratePipeline = async (e: FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;

    setIsLoading(true);
    setErrorMessage("");
    setSandboxWarning("");

    try {
      const res = await fetch("/api/pipeline/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topicInput, style: "scientific" }),
      });

      if (!res.ok) {
        throw new Error("Pipeline system response failure. Check server telemetry.");
      }

      const data = await res.json();
      setActivePipeline(data);
      if (data.sandboxWarning) {
        setSandboxWarning(data.sandboxWarning);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Failed to contact Gemini pipeline service.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (presetKey: string) => {
    const preset = PIPELINE_TEMPLATES[presetKey];
    if (preset) {
      setActivePipeline(preset);
      setTopicInput(preset.topic);
      setSandboxWarning("");
      setErrorMessage("");
    }
  };

  return (
    <div className="flex-1 overflow-y-auto min-h-[calc(100vh-64px)] w-full bg-background">
      {/* ---------------------------------------------------- */}
      {/* MAIN EXPLORER: INPUT & FLOW DIAGRAM */}
      {/* ---------------------------------------------------- */}
      <main className="p-6 md:p-8 w-full max-w-5xl mx-auto relative select-none">
        {/* Dynamic Glowing presets row */}
        <div className="flex gap-3 flex-wrap justify-center mb-6">
          <span className="text-xs font-mono text-on-surface-variant flex items-center shrink-0">Presets:</span>
          {Object.keys(PIPELINE_TEMPLATES).map((key) => (
            <button
              key={key}
              onClick={() => handleSelectPreset(key)}
              className={`px-3 py-1 rounded-full text-xs font-mono border cursor-pointer transition-all ${
                activePipeline.topic.toLowerCase() === key
                  ? "bg-accent-coral/20 border-accent-coral text-accent-coral"
                  : "bg-surface-container border-ui-border text-on-surface-variant hover:text-white hover:border-on-surface-variant"
              }`}
            >
              {PIPELINE_TEMPLATES[key].topic}
            </button>
          ))}
        </div>

        {/* Hero title */}
        <section className="mb-10 text-center relative z-10">
          <h1 className="font-serif text-headline-lg md:text-display-lg text-on-surface mb-3 drop-shadow-xl select-none leading-tight font-black">
            DrillDown: Live Pipeline Graph
          </h1>
          <p className="font-sans text-body-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
            Specify any multi-step scientific or visual topic to build, synthesize, and inspect interactive Gemini processing layers.
          </p>

          {/* Glowing central Search/Query box */}
          <div className="relative max-w-3xl mx-auto group">
            <div className="absolute inset-0 bg-accent-coral opacity-15 blur-2xl rounded-full transition-opacity group-hover:opacity-25" />
            
            <form 
              onSubmit={handleGeneratePipeline}
              className="relative flex flex-col md:flex-row items-stretch md:items-center bg-primary-container border border-ui-border rounded-xl p-2 gap-2 shadow-2xl focus-within:ring-1 focus-within:ring-accent-coral focus-within:shadow-[0_0_15px_rgba(244,132,95,0.4)] transition-all"
            >
              <div className="flex items-center flex-1">
                <span className="material-symbols-outlined text-on-surface-variant ml-2 text-[24px]">
                  search
                </span>
                <input 
                  type="text"
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="e.g., How Volcanoes Work, Tsunami Physics, Photosynthesis, Quantum Crypto..."
                  className="w-full bg-transparent border-none text-on-surface font-sans text-body-lg px-4 py-3 focus:outline-none placeholder:text-on-surface-variant/45 text-sm"
                  disabled={isLoading}
                />
              </div>
              
              <div className="flex items-center gap-2 justify-end p-1 md:p-0">
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="bg-accent-coral text-white h-11 px-5 rounded-lg font-mono text-technical-sm font-bold hover:bg-opacity-90 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
                >
                  {isLoading ? "Synthesizing..." : "Generate"}
                  <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                </button>

                <label 
                  className="bg-surface-variant hover:bg-surface-bright text-on-surface h-11 px-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer font-mono text-technical-sm transition-all border border-ui-border select-none shrink-0"
                  title="Upload apparel or science process photo to compile live pipeline flow"
                >
                  <span className="material-symbols-outlined text-[16px] text-accent-coral">upload_file</span>
                  <span>Upload Image</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileUpload} 
                    disabled={isLoading}
                  />
                </label>
              </div>
            </form>
          </div>

          {sandboxWarning && (
            <div className="mt-4 text-xs font-mono text-accent-coral bg-accent-coral/10 py-2.5 px-4 rounded-xl max-w-xl mx-auto border border-accent-coral/20">
              ⚡ {sandboxWarning}
            </div>
          )}

          {errorMessage && (
            <div className="mt-4 text-xs font-mono text-red-400 bg-red-400/10 py-2 px-3 rounded-lg max-w-xl mx-auto">
              ⚠️ {errorMessage}
            </div>
          )}
        </section>

        {/* Pipeline details & layout (Centered single column) */}
        <div className="max-w-4xl mx-auto pb-16">
          
          {/* Live Pipeline flow nodes diagram (Centered Showcase) */}
          <div className="glass-panel border border-ui-border rounded-xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-coral to-transparent opacity-60" />
            
            <div className="flex items-center justify-between mb-8 border-b border-ui-border pb-4">
              <h2 className="font-mono text-technical-sm text-on-surface flex items-center gap-2 tracking-wide uppercase font-bold">
                <span className="material-symbols-outlined text-[18px] text-accent-coral">
                  account_tree
                </span>
                Active Pipeline Architecture
              </h2>
              <span className="font-mono text-label-caps px-2 py-1 bg-surface-container-highest rounded text-on-surface-variant">
                {activePipeline.statusLabel}
              </span>
            </div>

            {/* Simulated Nodes & flow diagrams */}
            <div className="relative min-h-[250px] flex items-center justify-center flex-col sm:flex-row gap-8 py-4 px-2">
              {activePipeline.nodes.map((node, index) => {
                const colors = {
                  client: "border-primary/40 hover:border-primary text-primary",
                  server: "border-accent-coral/40 hover:border-accent-coral text-accent-coral",
                  gpu_model: "border-tertiary/40 hover:border-tertiary text-tertiary",
                };
                
                return (
                  <div key={node.id} className="relative flex items-center">
                    {/* Node block design */}
                    <div className={`relative z-10 bg-surface-container border p-4 rounded-lg shadow-xl w-40 text-center hover:scale-[1.03] transition-all group/node cursor-pointer ${
                      colors[node.type as keyof typeof colors] || "border-ui-border"
                    } ${node.status === "processing" ? "ring-1 ring-accent-coral/60" : ""}`}>
                      <span className="material-symbols-outlined mb-2 text-[28px] block">
                        {node.icon || "dns"}
                      </span>
                      <div className="font-mono text-technical-sm font-bold text-white mb-1 tracking-tight">
                        {node.label}
                      </div>
                      <div className="text-[10px] text-on-surface-variant font-mono max-w-full truncate">
                        {node.description || "Active Node Handler"}
                      </div>
                      {node.latencyMs !== undefined && node.latencyMs > 0 && (
                        <div className="text-[9px] font-mono text-success-green bg-success-green/10 px-1 py-0.5 rounded inline-block mt-2 font-bold">
                          {node.latencyMs}ms latency
                        </div>
                      )}
                      
                      {/* Interactive detail popup */}
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-48 p-2.5 bg-surface-container-highest rounded border border-ui-border shadow-2xl opacity-0 group-hover/node:opacity-100 transition-opacity duration-300 pointer-events-none text-[10px] text-left font-mono z-30 leading-relaxed text-[#c5c6cd]">
                        <span className="font-bold text-accent-coral capitalize">Layer: {node.type}</span><br/>
                        <span>{node.description}</span>
                      </div>
                    </div>

                    {/* Edge Connection vector connectors */}
                    {index < activePipeline.nodes.length - 1 && (
                      <div className="hidden sm:block absolute top-1/2 left-[calc(100%+8px)] w-[24px] h-[2px]">
                        <svg className="w-full h-2 overflow-visible">
                          <line 
                            x1="0" y1="4" x2="32" y2="4" 
                            stroke="#2D3748" 
                            strokeWidth="2" 
                            strokeDasharray="4 4"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom summary readout */}
            <div className="mt-4 p-4 rounded-lg bg-surface-container-low border border-ui-border text-xs font-mono text-on-surface-variant">
              <span className="text-accent-coral font-bold uppercase mr-1">Compile Summary:</span>
              {activePipeline.summary}
            </div>
          </div>

        </div>

        {/* Spec details row */}
        <footer className="mt-8 pt-8 border-t border-ui-border flex flex-col md:flex-row justify-between items-center text-on-surface-variant font-mono text-xs max-w-4xl mx-auto">
          <p>© 2026 DrillDown Project. Custom visual pipeline compiler.</p>
          <div className="flex gap-4 mt-4 md:mt-0 select-none text-[11px]">
            <span className="text-accent-coral">Status: Online</span>
            <span>•</span>
            <span>Gemini 2.5 Flash Pipeline</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
