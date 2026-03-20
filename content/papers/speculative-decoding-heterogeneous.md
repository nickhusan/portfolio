---
title: "Heterogeneous Speculative Decoding Across GPU Tiers"
authors: ["Pharath Sathya", "Raj Patel"]
venue: "NeurIPS 2025"
year: 2025
abstract: "Speculative decoding uses a small draft model to generate candidate tokens verified by a larger target model, reducing latency by 2-4x. Existing work assumes homogeneous hardware; in practice, clusters mix GPU generations. We study speculative decoding when draft and target models run on different GPU tiers (A100/H100, A6000/3090), characterizing the communication bottleneck and proposing an adaptive batch scheduling policy that reduces end-to-end latency by 31% over naive deployment on heterogeneous clusters."
pdf_url: "https://arxiv.org/abs/2025.09876"
code_url: "https://github.com/pharath/hetero-speculative"
---
