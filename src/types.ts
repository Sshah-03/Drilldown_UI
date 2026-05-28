/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ActiveTab {
  Explorer = "Explorer",
  Canvas = "Canvas",
}

// Visual driller types (Canvas Tab)
export interface RetailMatch {
  brand: string;
  name: string;
  price: string;
  matchPercentage: number;
  imageUrl: string;
  sourceUrl?: string;
}

export interface IdentifiedItem {
  category: string;
  colorHex: string;
  pattern: string;
  fit: string;
  materialProb: string;
  shapeMatch: number; // e.g. 94.2
  textureAnalysis: number; // e.g. 88.7
  matches: RetailMatch[];
}

export interface Hotspot {
  id: string;
  name: string;
  top: string; // e.g. "35%"
  left: string; // e.g. "45%"
  itemDetails: IdentifiedItem;
}

export interface DrillScene {
  imageUrl: string;
  caption: string;
  hotspots: Hotspot[];
}

export interface DrillHistoryItem {
  levelLabel: string;
  itemCategory: string;
  imageUrl: string;
}

// Pipeline architecture generator types (Explorer Tab)
export interface PipelineNode {
  id: string;
  label: string;
  type: string;
  status: "idle" | "processing" | "success" | "error";
  description?: string;
  icon?: string;
  latencyMs?: number;
}

export interface ApiContract {
  intent: string;
  topic: string;
  parameters: {
    depth: number;
    style: string;
    [key: string]: any;
  };
}

export interface ExplorationPipeline {
  topic: string;
  nodes: PipelineNode[];
  summary: string;
  apiContract: ApiContract;
  renderSymbol: string; // e.g. "3d_rotation", "globe", "monitoring"
  statusLabel: string;
}
