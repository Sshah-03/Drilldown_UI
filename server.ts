/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "15mb" })); // Permit medium base64 image posts

const PORT = 3000;

// Setup lazy Gemini client
let ai: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key !== "") {
      ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return ai;
}

// ----------------------------------------------------
// API ENDPOINT 1: Health Check
// ----------------------------------------------------
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// ----------------------------------------------------
// API ENDPOINT 2: Interactive Pipeline Generator (Explorer Mode)
// ----------------------------------------------------
app.post("/api/pipeline/generate", async (req, res) => {
  const { topic, style, imageBase64 } = req.body;
  if (!topic && !imageBase64) {
    return res.status(400).json({ error: "Missing 'topic' or 'imageBase64' in request body" });
  }

  const client = getGeminiClient();

  if (!client) {
    if (imageBase64) {
      // Simulate dynamic visual pipeline generation in Sandbox mode
      console.log("[DrillDown Sandbox - No API Key] Simulating visual pipeline generation.");
      const visualFallback = {
        topic: "Visual Apparel Identification",
        summary: "An optimized image parsing system tracking geometric contour models, fabric weaves, and item tagging descriptors via spatial vector coordinates.",
        renderSymbol: "waves",
        statusLabel: "Procedural Local Synthesizer Active",
        apiContract: {
          intent: "image_vector_parsing",
          topic: "Visual Apparel Identification",
          parameters: { depth: 3, style: "visual_neural" }
        },
        nodes: [
          { id: "v_1", label: "Image Capture Client", type: "client", status: "success", description: "Standardizing pixels with local texture metrics", icon: "photo_camera", latencyMs: 8 },
          { id: "v_2", label: "Contour Analytics", type: "server", status: "processing", description: "Isolating product bounding regions", icon: "filter_center_focus", latencyMs: 35 },
          { id: "v_3", label: "Fashion Vector Search", type: "gpu_model", status: "idle", description: "Retrieving closest matches from index clusters", icon: "search", latencyMs: 0 }
        ],
        sandboxWarning: "Sandboxed mode active. Add your GEMINI_API_KEY to activate live, real-time Gemini image-to-pipeline synthesis!"
      };
      return res.json(visualFallback);
    }

    const normalizedTopic = (topic || "").toLowerCase().trim();
    // Elegant fallback library if GEMINI_API_KEY is not initialized or configured
    console.log(`[DrillDown Sandbox - No API Key] Simulating pipeline generation for: ${topic}`);
    
    // Check if we have an exact match in our pre-built examples (fallback database)
    const localTemplates: Record<string, any> = {
      "how volcanoes work": {
        topic: "How Volcanoes Work",
        summary: "A multi-layered physical simulation tracking fluid viscosities, active convection currents, and tectonic stress within volcanic conduits.",
        renderSymbol: "3d_rotation",
        statusLabel: "Running in Sandbox (Local Mock)",
        apiContract: {
          intent: "generate_viz",
          topic: "How Volcanoes Work",
          parameters: { depth: 3, style: style || "scientific" }
        },
        nodes: [
          { id: "n_1", label: "Seismic Monitor", type: "client", status: "success", description: "Real-time geophone vibration arrays", icon: "sensors", latencyMs: 2 },
          { id: "n_2", label: "Magma Viscosity CPU", type: "server", status: "processing", description: "Calculating basaltic fluid shear forces", icon: "dns", latencyMs: 14 },
          { id: "n_3", label: "3D Particle GPU", type: "gpu_model", status: "idle", description: "Visualizing convective ash plumes", icon: "model_training", latencyMs: 0 }
        ]
      },
      "photosynthesis process": {
        topic: "Photosynthesis Process",
        summary: "Detailed biochemical pipeline tracking photosystem excitation levels, water splitting, and carbon fixation cycle pathways.",
        renderSymbol: "nature",
        statusLabel: "Running in Sandbox (Local Mock)",
        apiContract: {
          intent: "generate_chemical_viz",
          topic: "Photosynthesis Process",
          parameters: { depth: 4, style: style || "quantum" }
        },
        nodes: [
          { id: "p_1", label: "Light Harvester", type: "client", status: "success", description: "Chloroplast reaction center mapping", icon: "flare", latencyMs: 4 },
          { id: "p_2", label: "Electron Transport", type: "server", status: "success", description: "Iterative dynamic hydrogen transfers", icon: "science", latencyMs: 25 },
          { id: "p_3", label: "Calvin Matrix", type: "gpu_model", status: "success", description: "Predicting hexose synthesis rate", icon: "scatter_plot", latencyMs: 18 }
        ]
      }
    };

    const matchedTemplate = localTemplates[normalizedTopic];
    if (matchedTemplate) {
      return res.json({
        ...matchedTemplate,
        sandboxWarning: "Sandboxed mode active. Add your GEMINI_API_KEY in the Secrets panel for custom, live, real-time Gemini generation!"
      });
    }

    // Dynamic procedural pipeline generator when keyword is missing
    const words = (topic || "System Processing").split(" ");
    const keyTerm = words[words.length - 1];
    const generatedFallback = {
      topic: topic || "Uploaded Image Process",
      summary: `A multi-dimensional conceptual pipeline for ${topic || "Uploaded Image Process"}, tracing telemetry endpoints and mapping systemic flow states interactively.`,
      renderSymbol: "hub",
      statusLabel: "Procedural Local Synthesizer Active",
      apiContract: {
        intent: "conceptual_pipeline",
        topic: topic || "Uploaded Image Process",
        parameters: { depth: 3, style: style || "academic" }
      },
      nodes: [
        { id: "dn_1", label: `Local Client`, type: "client", status: "success", description: `Dynamic rendering of client state for ${keyTerm}`, icon: "devices", latencyMs: 5 },
        { id: "dn_2", label: `${keyTerm} Server`, type: "server", status: "processing", description: `Synthesizing structural logs of ${topic || "Uploaded Image Process"}`, icon: "dns", latencyMs: 40 },
        { id: "dn_3", label: `${keyTerm} Logic Node`, type: "gpu_model", status: "idle", description: `Predictive heuristics for ${keyTerm} outputs`, icon: "psychology", latencyMs: 0 }
      ],
      sandboxWarning: "Sandboxed mode active. Add your GEMINI_API_KEY in the Secrets panel to activate live, real-time model synthesis for any topic!"
    };
    return res.json(generatedFallback);
  }

  // ----------------------------------------------------
  // Live Gemini API Synthesis Mode
  // ----------------------------------------------------
  try {
    let promptText = "";
    let parts: any[] = [];

    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: imageBase64.includes("image/png") ? "image/png" : "image/jpeg",
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
        }
      });
      promptText = `
        Identify the main system, scientific process, physical item, or technology shown or represented in this image (e.g. "Water Purification", "Apparel Design & Visual Search", "Solar Array Conduction", "Combustion Engine").
        Compile an in-depth systems visualization & data processing pipeline for this identified topic.
      `;
    } else {
      promptText = `
        The user wants to build a custom multi-dimensional data visualization and processing pipeline for this topic: "${topic}".
        The style parameter requested is: "${style || 'analytical'}".
      `;
    }

    const finalPrompt = `
      You are an expert systems compiler.
      ${promptText}
      Generate a comprehensive representation of this visualization/processing pipeline inside a system architecture.

      Generate exactly 3 connected nodes:
      - Node 1: A frontend client data capture node ('client').
      - Node 2: A server calculation node ('server').
      - Node 3: A deep intelligence or GPU simulation model ('gpu_model').

      Ensure the descriptions of the nodes are deeply specific, scientifically accurate, and perfectly tailored to the requested topic or uploaded image concept.
      Use one of these symbols for 'renderSymbol': ["3d_rotation", "globe", "monitoring", "hub", "science", "token", "waves", "scatter_plot", "nature"].
    `;

    parts.push({ text: finalPrompt });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["topic", "summary", "renderSymbol", "statusLabel", "apiContract", "nodes"],
          properties: {
            topic: { type: Type.STRING },
            summary: { type: Type.STRING, description: "A high-level systems explanation of this pipeline." },
            renderSymbol: { type: Type.STRING, description: "Display metric symbol" },
            statusLabel: { type: Type.STRING, description: "Status info like 'Active / Thread Safe'" },
            apiContract: {
              type: Type.OBJECT,
              required: ["intent", "topic", "parameters"],
              properties: {
                intent: { type: Type.STRING, description: "Custom intent snake_case code string" },
                topic: { type: Type.STRING },
                parameters: {
                  type: Type.OBJECT,
                  properties: {
                    depth: { type: Type.INTEGER },
                    style: { type: Type.STRING }
                  }
                }
              }
            },
            nodes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["id", "label", "type", "status", "description", "icon", "latencyMs"],
                properties: {
                  id: { type: Type.STRING },
                  label: { type: Type.STRING },
                  type: { type: Type.STRING, description: "Must be either 'client', 'server' or 'gpu_model'" },
                  status: { type: Type.STRING, description: "Must be active status: 'success', 'processing', or 'idle'" },
                  description: { type: Type.STRING, description: "Short details of what this pipeline layer processes for the topic" },
                  icon: { type: Type.STRING, description: "Material symbols icons name like 'devices', 'dns', 'memory', 'sensors', 'psychology'" },
                  latencyMs: { type: Type.INTEGER, description: "Estimated transaction processing speed" }
                }
              }
            }
          }
        }
      }
    });

    const outputText = response.text || "{}";
    const pipelineData = JSON.parse(outputText.trim());
    return res.json(pipelineData);
  } catch (err: any) {
    console.error("Gemini pipeline generation failed:", err);
    return res.status(500).json({ error: "Failed to assemble pipeline via Gemini", message: err.message });
  }
});

// ----------------------------------------------------
// API ENDPOINT 3: Retail Vision Analyzer (Canvas Discovery)
// ----------------------------------------------------
app.post("/api/drill/analyze", async (req, res) => {
  const { imageBase64, imageUrl } = req.body;
  const client = getGeminiClient();

  if (!client) {
    console.log("[DrillDown Sandbox - No API Key] Sandbox Vision Drill activated.");
    return res.json({
      sandboxMode: true,
      sandboxWarning: "Sandbox mode active. Setup GEMINI_API_KEY for dynamic Vision analysis on custom uploads!"
    });
  }

  try {
    let parts: any[] = [];
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: imageBase64.includes("image/png") ? "image/png" : "image/jpeg",
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
        }
      });
    } else if (imageUrl) {
      // In vision API, fetching remote resources on the sandbox is safer with standard downloads,
      // but passing full blobs or base64 is preferred. We request base64 from client.
      return res.status(400).json({ error: "Please provide a standard base64 image string for visual processing." });
    } else {
      return res.status(400).json({ error: "No image content provided." });
    }

    parts.push({
      text: `
        Analyze this fashion portrait. Identify exactly 3 prominent clothing elements in the image.
        For each clothing element, provide:
        - name (the literal classification label, e.g. "Tailored Blazer", "Straight Jeans", "White T-Shirt", "Leather Chelsea Boots")
        - top and left percentage estimated bounding hot-spot coordinates contextually (e.g. for blazer top: "35%", left: "45%")
        - unique ID for each clothing item (e.g. "outerwear", "pants", "shoes").
        - Category name
        - Color Hex value representing the color
        - Pattern style (e.g. "Solid", "Stripes")
        - Fit style (e.g. "Oversized", "Relaxed", "Skinny")
        - Material probability guess (e.g. "Wool Blend (85%)", "Regular Denim (100%)")
        - Shape Match percentage confidence (between 80 and 99)
        - Texture Analysis percentage confidence (between 80 and 99)
        - List 3 simulated clothing item matches containing 'brand', 'name', 'price', 'matchPercentage', and default stock Unsplash image coordinates matching the theme perfectly.
      `
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["hotspots"],
          properties: {
            hotspots: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["id", "name", "top", "left", "itemDetails"],
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  top: { type: Type.STRING },
                  left: { type: Type.STRING },
                  itemDetails: {
                    type: Type.OBJECT,
                    required: ["category", "colorHex", "pattern", "fit", "materialProb", "shapeMatch", "textureAnalysis", "matches"],
                    properties: {
                      category: { type: Type.STRING },
                      colorHex: { type: Type.STRING },
                      pattern: { type: Type.STRING },
                      fit: { type: Type.STRING },
                      materialProb: { type: Type.STRING },
                      shapeMatch: { type: Type.NUMBER },
                      textureAnalysis: { type: Type.NUMBER },
                      matches: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          required: ["brand", "name", "price", "matchPercentage", "imageUrl"],
                          properties: {
                            brand: { type: Type.STRING },
                            name: { type: Type.STRING },
                            price: { type: Type.STRING },
                            matchPercentage: { type: Type.NUMBER },
                            imageUrl: { type: Type.STRING }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return res.json(data);
  } catch (err: any) {
    console.error("Gemini vision analysis failed:", err);
    return res.status(500).json({ error: "Failed to analyze image via Vision API", message: err.message });
  }
});

// ----------------------------------------------------
// Mounting Vite / Static Assets
// ----------------------------------------------------
async function initializeApp() {
  if (process.env.NODE_ENV !== "production") {
    // Dynamic import to keep production bundle lean without bundling dev Vite components
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("[DrillDown Server] Mounted Vite in development mode");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("[DrillDown Server] Serving production static assets from dist/");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[DrillDown App] Server running at http://localhost:${PORT}`);
  });
}

initializeApp().catch((err) => {
  console.error("Failed to initialize backend server:", err);
});
