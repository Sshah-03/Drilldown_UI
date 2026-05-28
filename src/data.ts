/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DrillScene, ExplorationPipeline } from "./types";

// Default Street Fashion Scene
export const DEFAULT_DRILL_SCENE: DrillScene = {
  imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAt6D0zPbhyRk-wpRyzuKVPEECe3JVMqb-geypajgT3Gb2giHTKeALrNdgRNACHZZ1C6JcbtScUZ2MRZX6j9RXK2QBiSrnqRu1bbFJ6WQ16ixpAsisHgO24kHI8wzAljWePPYpGo5plJ3TxYt_EfPP0AIhbi3L9ezp4g4fL9mmOEzVmhdiTiWd0-3Dtm1iHNYXdWKbL5VaN-fdfi4bUNcnUQNZk51pInpx_JUMk66uqvIdWmS48EBAUo4OFCdMHGWKHd8iNPioXv-wi",
  caption: "Urban street style model walking confidently carrying oversized black blazer",
  hotspots: [
    {
      id: "blazer",
      name: "Tailored Blazer",
      top: "35%",
      left: "45%",
      itemDetails: {
        category: "Tailored Blazer",
        colorHex: "#1A1A1A",
        pattern: "Solid / None",
        fit: "Oversized",
        materialProb: "Wool Blend (87%)",
        shapeMatch: 94.2,
        textureAnalysis: 88.7,
        matches: [
          {
            brand: "HUGO BOSS",
            name: "Slim-fit Virgin Wool Blazer",
            price: "$495.00",
            matchPercentage: 98,
            imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJALvwjkP3yCUmo3puKkrDhlMs32JYiXfPx-1y97PWyoyFeaqvrtymyzdMMcxkEoUjLFH8_pcccHkRH9jLDAjaz9wGGyelorn5CWFGMmS_UPcz_rzogMJZ_xhFNIaaJsYrSafwHTOyBZTvgH2t-5WN7RpZ-rg66mrwCMIGiXwgrNxVF_TgT__hZ7UnnTJAE1GqYmlAaqMUMjPA1bihNuQMD1a7b03Z_jRPXw177IiIBEjR0dLmHPlhVWMvmAkqyV0TycLukUbVs-x_"
          },
          {
            brand: "RALPH LAUREN",
            name: "Morgan Stretch Wool Jacket",
            price: "$650.00",
            matchPercentage: 85,
            imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRiTmMgQSRU5gtx9h3vUJCPEnNsltycQ9WO4bOSKgeuJx29beAbJdjSzbaPg_Hlpu6spCqjl62J98CJaOWT-sth4BMcv2hdV1QM40_XBFwl-pbMubw-RLaDAanvVS6J8_5m7zW5_wsGLqhrPQkdZyNKzjMO-GnX3fbR1PenGxkf-ubasK6WJjDhkZP3yIzEAXQewaS98LtRlvxQCi0oeX_JMbhdZKGn9HWRxvSirXhfBx0aeS1mDugWVr4YvBdaQYJ1SSnf6ROdg3A"
          },
          {
            brand: "ACNE STUDIOS",
            name: "Oversized Wool Blazer",
            price: "$720.00",
            matchPercentage: 80,
            imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&auto=format&fit=crop&q=80"
          },
          {
            brand: "ZARA",
            name: "Classic Textured Blazer",
            price: "$119.00",
            matchPercentage: 74,
            imageUrl: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=400&auto=format&fit=crop&q=80"
          }
        ]
      }
    },
    {
      id: "t_shirt",
      name: "White T-Shirt",
      top: "44%",
      left: "47%",
      itemDetails: {
        category: "Basic Crewneck Tee",
        colorHex: "#FFFFFF",
        pattern: "Pure White",
        fit: "Relaxed Fit",
        materialProb: "Organic Cotton (100%)",
        shapeMatch: 97.4,
        textureAnalysis: 93.1,
        matches: [
          {
            brand: "JAMES PERSE",
            name: "Classic Cotton Crewneck",
            price: "$95.00",
            matchPercentage: 96,
            imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80"
          },
          {
            brand: "UNIQLO",
            name: "Supima Cotton Crew Neck",
            price: "$19.90",
            matchPercentage: 91,
            imageUrl: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&auto=format&fit=crop&q=80"
          },
          {
            brand: "HANDM",
            name: "Regular Fit T-shirt",
            price: "$12.99",
            matchPercentage: 84,
            imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&auto=format&fit=crop&q=80"
          }
        ]
      }
    },
    {
      id: "jeans",
      name: "Light Wash Jeans",
      top: "65%",
      left: "44%",
      itemDetails: {
        category: "Straight-fit Denim",
        colorHex: "#8FA8C1",
        pattern: "Light Wash / Sanded",
        fit: "Relaxed Straight",
        materialProb: "Rigid Denim (100%)",
        shapeMatch: 95.8,
        textureAnalysis: 91.5,
        matches: [
          {
            brand: "LEVI'S",
            name: "501 Original Fit Jeans",
            price: "$89.50",
            matchPercentage: 97,
            imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&auto=format&fit=crop&q=80"
          },
          {
            brand: "RE/DONE",
            name: "High Rise Loose Denim",
            price: "$265.00",
            matchPercentage: 88,
            imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&auto=format&fit=crop&q=80"
          }
        ]
      }
    }
  ]
};

// Default pipelines mapping (pre-generated templates for common topics)
export const PIPELINE_TEMPLATES: Record<string, ExplorationPipeline> = {
  "how volcanoes work": {
    topic: "How Volcanoes Work",
    summary: "A multi-layered physical simulation tracking fluid viscosities, structural failures, and thermal convection currents within an active orogen zone.",
    renderSymbol: "3d_rotation",
    statusLabel: "Active / Simulation Streaming",
    apiContract: {
      intent: "generate_viz",
      topic: "How Volcanoes Work",
      parameters: {
        depth: 3,
        style: "scientific"
      }
    },
    nodes: [
      {
        id: "node_1",
        label: "Thin Client",
        type: "client",
        status: "success",
        description: "WebGL Canvas displaying responsive fluid particles and thermal zones",
        icon: "devices",
        latencyMs: 8
      },
      {
        id: "node_2",
        label: "Node/Python Server",
        type: "server",
        status: "processing",
        description: "Executing fluid-dynamic Navier-Stokes equations and shear models",
        icon: "dns",
        latencyMs: 34
      },
      {
        id: "node_3",
        label: "Image Model",
        type: "gpu_model",
        status: "idle",
        description: "Vite/GLSL shaders rendering normal maps and heat emissions",
        icon: "model_training",
        latencyMs: 0
      }
    ]
  },
  "photosynthesis process": {
    topic: "Photosynthesis Process",
    summary: "Quantum chemistry pipeline tracking photonic capture, water lysis in Photosystem II, and dynamic Calvincycle feedback loops.",
    renderSymbol: "nature",
    statusLabel: "Rendering Ribulose Conformation",
    apiContract: {
      intent: "generate_chemical_viz",
      topic: "Chloroplast Convection and Energy State",
      parameters: {
        depth: 4,
        style: "quantum_microscopic"
      }
    },
    nodes: [
      {
        id: "p_1",
        label: "Molecular Stream",
        type: "client",
        status: "success",
        description: "D3 vector node layout tracking CO2 / H2O stoichiometric counts",
        icon: "scatter_plot",
        latencyMs: 4
      },
      {
        id: "p_2",
        label: "Solvent Engine",
        type: "server",
        status: "success",
        description: "Enzyme lock-and-key docking algorithms and standard free energy maps",
        icon: "science",
        latencyMs: 22
      },
      {
        id: "p_3",
        label: "Photochemical Sim",
        type: "gpu_model",
        status: "success",
        description: "Excited excitation state state-transition wave simulations",
        icon: "flare",
        latencyMs: 15
      }
    ]
  },
  "blockchain ledger dynamics": {
    topic: "Blockchain Ledger Dynamics",
    summary: "Cryptographic state synchronizer displaying gossip protocols, mempool density, and Merkle tree state commitments across Byzantine networks.",
    renderSymbol: "hub",
    statusLabel: "Mining State Confirmed (Pool v8)",
    apiContract: {
      intent: "ledger_audit",
      topic: "Byzantine Gossip Simulation",
      parameters: {
        depth: 2,
        style: "asynchronous_nodes"
      }
    },
    nodes: [
      {
        id: "b_1",
        label: "Gossip Tracker",
        type: "client",
        status: "success",
        description: "Graph UI tracking block broadcast speeds across geographic clients",
        icon: "groups",
        latencyMs: 12
      },
      {
        id: "b_2",
        label: "Mempool Parser",
        type: "server",
        status: "processing",
        description: "Calculating fee densities and sorting transactions heuristically",
        icon: "menu_book",
        latencyMs: 18
      },
      {
        id: "b_3",
        label: "ECDSA Solver",
        type: "gpu_model",
        status: "idle",
        description: "Parallel GPU verification of block transactions and hash outputs",
        icon: "vpn_key",
        latencyMs: 0
      }
    ]
  }
};
