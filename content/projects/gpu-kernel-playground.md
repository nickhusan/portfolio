---
title: "GPU Kernel Playground"
description: "Collection of annotated CUDA kernels for learning GPU programming. Covers matrix multiply, flash attention, and kernel fusion patterns."
tags: [cuda, c++, gpu, education]
github_url: "https://github.com/nickhusan/gpu-kernel-playground"
date: "2026-01-08"
---

## What This Is

A learning-oriented collection of CUDA kernels, each heavily annotated with explanations of why specific optimization choices were made. Started as my own study notes, now used by others picking up GPU programming.

## Kernels Included

- **Naive → Tiled → Tensor Core GEMM** — step-by-step optimization from 2 TFLOPS to 120+ TFLOPS on A6000
- **Flash Attention** — reimplementation of FlashAttention-2 with inline commentary on the online softmax trick
- **Fused LayerNorm + ReLU** — demonstrating kernel fusion to eliminate memory round-trips
- **Quantized GEMM** — INT4 × FP16 mixed-precision kernel with dequantization in shared memory

## Example: Tiled Matrix Multiply

```cuda
__global__ void matmul_tiled(float *A, float *B, float *C, int N) {
    __shared__ float tileA[TILE][TILE];
    __shared__ float tileB[TILE][TILE];

    int row = blockIdx.y * TILE + threadIdx.y;
    int col = blockIdx.x * TILE + threadIdx.x;
    float sum = 0.0f;

    for (int t = 0; t < N / TILE; t++) {
        tileA[threadIdx.y][threadIdx.x] = A[row * N + t * TILE + threadIdx.x];
        tileB[threadIdx.y][threadIdx.x] = B[(t * TILE + threadIdx.y) * N + col];
        __syncthreads();

        for (int k = 0; k < TILE; k++)
            sum += tileA[threadIdx.y][k] * tileB[k][threadIdx.x];
        __syncthreads();
    }
    C[row * N + col] = sum;
}
```

Each kernel includes benchmarks, Nsight Compute analysis, and "what I'd do differently" notes.
