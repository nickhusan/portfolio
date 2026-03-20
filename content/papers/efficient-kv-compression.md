---
title: "Adaptive KV Cache Compression for Long-Context LLM Inference"
authors: ["Pharath Sathya", "Sarah Chen", "James Liu"]
venue: "ICML 2026"
year: 2026
abstract: "We present AdaptiveKV, a dynamic KV cache compression method that selectively evicts and quantizes attention states based on token importance scores computed at inference time. Unlike fixed eviction policies, AdaptiveKV learns per-layer eviction thresholds that preserve task-relevant context while reducing peak VRAM usage by 62% on 128k-context benchmarks. We demonstrate consistent performance across long-document QA, code completion, and multi-turn dialogue tasks, with less than 1.2% accuracy degradation versus full-cache baselines at 4x compression ratios."
pdf_url: "https://arxiv.org/abs/2026.00001"
code_url: "https://github.com/pharath/adaptive-kv"
---
