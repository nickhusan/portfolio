---
title: "Kanji Transformer"
description: "Sequence-to-sequence model for Japanese kanji reading prediction. Fine-tuned on JMdict with custom tokenizer handling mixed scripts."
tags: [pytorch, nlp, japanese, transformers]
github_url: "https://github.com/nickhusan/kanji-transformer"
url: "https://kanji.nick.dev"
date: "2025-11-20"
---

## Problem

Japanese kanji can have multiple readings depending on context (音読み vs 訓読み, plus irregular compounds). Existing dictionary lookups fail on novel compounds and proper nouns. This model predicts readings directly from context.

## Approach

- Custom **BPE tokenizer** trained on mixed Japanese scripts (kanji, hiragana, katakana, romaji) with character-level fallback
- **Encoder-decoder transformer** (6 layers, 512 dim) fine-tuned on JMdict entries augmented with sentence-level context from BCCWJ corpus
- Beam search decoding with reading-validity constraints

## Results

Achieved 94.2% accuracy on held-out JMdict test set, outperforming MeCab + dictionary baseline (87.1%) particularly on compound words and names. The live demo processes input in ~50ms on a single CPU.

```bash
# Try the CLI
echo "東京都庁に行く" | kanji-read predict
# Output: とうきょうとちょうにいく
```
