---
title: "vLLM Benchmark Suite"
description: "End-to-end benchmarking toolkit for vLLM serving. Measures throughput, latency percentiles, and TTFT across quantization methods and GPU configurations."
tags: [python, cuda, vllm, benchmarking]
github_url: "https://github.com/nickhusan/vllm-benchmark-suite"
date: "2026-02-15"
---

## Motivation

When evaluating LLM inference engines, synthetic benchmarks rarely reflect production workloads. This toolkit generates realistic request distributions and measures the metrics that actually matter: P50/P95/P99 latency, time-to-first-token, and sustained throughput under load.

## Architecture

- **Load Generator** — Configurable request patterns (Poisson arrivals, burst, steady-state) with variable prompt/completion lengths
- **Metric Collector** — Hooks into vLLM's async engine to capture per-request timing without overhead
- **Report Builder** — Generates comparison tables and latency distribution plots across runs

## Key Results

Benchmarked AWQ 4-bit vs GPTQ 4-bit vs FP16 on dual A6000s with Llama 3 70B. AWQ consistently delivered 15-20% higher throughput at matched latency targets, confirming the quantization choice for our production deployment.

```python
# Example: run a benchmark sweep
from vllm_bench import BenchmarkSuite, LoadProfile

suite = BenchmarkSuite(
    model="meta-llama/Llama-3-70b",
    quantizations=["awq-4bit", "gptq-4bit", "fp16"],
    gpu_config="2xA6000",
)
suite.run(LoadProfile.PRODUCTION, duration_minutes=10)
suite.report("results/llama3-70b-comparison")
```
