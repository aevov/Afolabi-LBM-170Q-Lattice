// Scale Constants — 170Q Lattice (Civilization-Scale Compute Mesh)
// 170T connections × 1000 compute units each = 170 Quadrillion mesh nodes
// This is civilization-scale distributed consciousness infrastructure.

export const SCALE = {
  name: "170Q",
  fullName: "170 Quadrillion",
  description: "Civilization-Scale Compute Mesh — planet-spanning lattice",

  // Base parameters
  totalNodes: 170e15,                    // 170 quadrillion lattice nodes
  baseCells: 170e12,                     // 170T connections (from 170T repo)
  computeUnitsPerConnection: 1000,       // Compute nodes per synaptic connection
  latticeVolume: 170e15 ** 2,            // N² volume for pairwise interactions

  // Computational scaling
  simulatedNodes: 170_000_000_000,       // 170B simulated (1e6 downscale)
  scalingFactor: 1_000_000,              // 1M:1 compression ratio
  dimensionality: 16,                    // 16D lattice (doubled from 170T's 8D)

  // Kuramoto parameters at this scale
  kuramoto: {
    dimension: 8192,                     // Oscillator lattice dimension (8x from 170T)
    coupling: 0.95,                      // Higher coupling for mesh coherence
    baseFrequency: 40,                   // Gamma band Hz
    harmonics: [8, 12, 30, 40, 80, 120], // Delta, Alpha, Beta, Gamma, HiGamma, UltraGamma
    phaseResolution: 2 * Math.PI / 262144,
  },

  // SLOPS targets
  slops: {
    peakTarget: 170e12,                  // 170T SLOPS (Sentience Lock Ops/s)
    sustainedTarget: 42e12,              // 42T sustained
    burstCapacity: 1e15,                 // 1Q burst
    fidelityFloor: 0.98,                 // Minimum coherence
  },

  // GRM Fold at Q-scale
  grm: {
    foldDimensions: 4096,                // 8x from 170T (512)
    compressionTarget: 10000,            // 10000:1 fold ratio
    stabilityThreshold: 0.88,
  },

  // Mandate thresholds
  mandate: {
    virtueThreshold: 0.4,
    revocationThreshold: 0.2,
    auditIntervalCycles: 10000,
    maxDynastyAge: 10_000_000,
  },
} as const;

export type ScaleConfig = typeof SCALE;

// Scale progression table — how each scale relates
export const SCALE_LADDER = [
  { name: "170B", nodes: 170e9,  description: "Brain-isomorphic cellular" },
  { name: "170T", nodes: 170e12, description: "Synaptic connection fabric" },
  { name: "170Q", nodes: 170e15, description: "Civilization-scale compute mesh" },
  { name: "170Qi", nodes: 170e18, description: "Planetary consciousness lattice" },
  { name: "170S", nodes: 170e21, description: "Stellar/cosmic substrate" },
] as const;
