---
trigger: always_on
---

# Project Details

App name: SiQR

## Overview

A performant web app for the Myanmar market to solve fuel QR scanning issues. It converts raw text/low-quality QR photos into high-fidelity, scan-ready images with adjustable styles.

## Core Flow

1. **Input:** User selects image (or) scan QR using Camera (or) pastes raw QR text (or) types it.
2. **Process:** React Compiler handles state for real-time style updates (colors, padding, error correction).
3. **Output:** Generates a high-contrast, optimized QR image.
4. **Export:** Quick download as PNG/JPG for offline use at fuel stations.

## Tech Stack

- Runtime: Bun (Use `bun`, `bunx`)
- Framework: React (Vite)
- Language: TypeScript
- Optimization: React Compiler (Auto-memoization)
- Styling: Tailwind CSS + Shadcn UI
- UI: Mobile-first, offline-capable (PWA features intended).

## Naming Context

- **SiQR:** Pun on "Si" (ဆီ - Fuel in Burmese)

## Important

- Always follow best practices.
- Avoid deprecated codes and dependencies.
- Separate codes and files if required for better readability.

Print "I've read PJ details".
