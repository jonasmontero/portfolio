---
title: "Hello World: Building a High-Performance Systems Portfolio"
description: "Welcome to my technical blog. Exploring low-latency runtimes, perceptual color models, and AI agent architectures."
pubDate: 2026-09-29
tags: ["Architecture", "Rust", "WebAssembly", "Astro"]
---

Welcome to my technical journal. This blog serves as a dedicated engineering space to document architectural decisions, low-level optimizations, and real-world lessons from building developer tooling and systems infrastructure.

---

## What to Expect Here

In upcoming posts, I will be deep-diving into the mechanics behind my open-source projects:

1. **Rust & Low-Level Computing:**
   - How to build sub-millisecond local development servers using Tokio and Axum.
   - Compiling complex perceptual color models (OKLCH, APCA, spectral CVD matrices) to WebAssembly with zero network overhead.

2. **Autonomous AI & Protocols:**
   - Architecting native **Model Context Protocol (MCP)** JSON-RPC 2.0 servers.
   - Enabling autonomous agents to reason over codebase ASTs and design tokens.

3. **Infrastructure & Hardening:**
   - Idempotent Linux cloud baselines for Ubuntu 24.04 LTS.
   - Zero-dependency container orchestration and reverse-proxy SSL pipelines.

---

## Code Example: Sub-Millisecond Color Math in Rust

Here is a quick glimpse of how **Colorust** processes bidirectional OKLCH space conversions:

```rust
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Oklch {
    pub l: f32, // Perceptual Lightness [0.0 .. 1.0]
    pub c: f32, // Chroma [0.0 .. ~0.4]
    pub h: f32, // Hue in degrees [0.0 .. 360.0]
}

impl Oklch {
    /// Convert an sRGB color into perceptual OKLCH color space
    pub fn from_rgb(rgb: &Rgb) -> Self {
        let oklab = Oklab::from_rgb(rgb);
        Self::from_oklab(&oklab)
    }
}
```

---

## Image & Asset Support

Astro natively supports full image optimization with zero layout shifts, automated WebP/AVIF conversions, and responsive scaling:

```markdown
![System Architecture Diagram](/favicon.svg)
```

Stay tuned for in-depth technical breakdowns and benchmarks!
