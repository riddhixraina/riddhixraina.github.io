// Measured values copied from each repository's results.
// Source: triton-fused-kernels README, A100-SXM4-40GB, bf16, Qwen2.5-7B shapes, median of 100 runs.
export const TOKENS = [1, 16, 128, 512, 2048, 8192]
export const kernels = {
  rmsnorm: {
    label: 'RMSNorm',
    eager: [0.0471, 0.0461, 0.0532, 0.0758, 0.256, 0.94],
    compile: [0.0102, 0.0072, 0.0082, 0.0102, 0.0297, 0.0942],
    triton: [0.0082, 0.0072, 0.0082, 0.0102, 0.0246, 0.0942],
    peak: [0, 2, 14, 46, 77, 80], speedup: [5.75, 6.43, 6.5, 7.4, 10.42, 9.98],
  },
  add: {
    label: 'Add + RMSNorm',
    eager: [0.0522, 0.0614, 0.0717, 0.1147, 0.4485, 1.6568],
    compile: [0.0082, 0.0082, 0.0102, 0.0184, 0.0512, 0.1833],
    triton: [0.0082, 0.0082, 0.0092, 0.0174, 0.0512, 0.1782],
    peak: [0, 4, 26, 54, 74, 85], speedup: [6.37, 7.5, 7.78, 6.59, 8.76, 9.3],
  },
  silu: {
    label: 'SwiGLU',
    eager: [0.0102, 0.0174, 0.0358, 0.1116, 0.3922, 1.5135],
    compile: [0.0072, 0.0092, 0.0195, 0.0573, 0.1874, 0.7066],
    triton: [0.0072, 0.0092, 0.0195, 0.0553, 0.1823, 0.6932],
    peak: [1, 13, 48, 68, 82, 86], speedup: [1.43, 1.89, 1.84, 2.02, 2.15, 2.18],
  },
}

// Source: vllm-quant-bench README, Qwen2.5-7B, one A100 40GB, 128 output tokens. Output tokens per second.
export const BATCHES = [1, 4, 16, 64]
export const quant = {
  512: {
    base: [81, 311, 987, 2148],
    awq: { toks: [183, 603, 1502, 2189], ratio: [2.24, 1.94, 1.52, 1.02] },
    gptq: { toks: [130, 444, 1199, 1971], ratio: [1.6, 1.43, 1.21, 0.92] },
  },
  2048: {
    base: [77, 251, 566, 800],
    awq: { toks: [156, 381, 613, 688], ratio: [2.02, 1.52, 1.08, 0.86] },
    gptq: { toks: [114, 301, 524, 620], ratio: [1.48, 1.2, 0.93, 0.77] },
  },
}
