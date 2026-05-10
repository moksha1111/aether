# Aether — creative studio with shader-distorted 3D blob

> Creative-studio landing page with a shader-distorted 3D blob hero, custom cursor, and Lenis smooth scroll.

**[Live demo →](https://aether-u93h.onrender.com)**

![preview](docs/aether.gif)

## What it does

A studio site with a hero centered on a procedurally distorted 3D blob, project case studies, an "approach" section, and a contact CTA. Scroll is Lenis-smoothed; pointer movement drives a custom blend-mode cursor.

## Tech

React 18 · Vite · Tailwind CSS v3 · React Three Fiber · `@react-three/drei` · Lenis

## Highlights

- Custom GLSL displacement shader on the blob, animated by time + mouse
- Lenis-driven smooth scroll synced with R3F's render loop
- Mix-blend-mode custom cursor that grows over interactive elements
- Hand-tuned palette and typography pairing for a calm, "design-studio" feel

## Run locally

```bash
npm install
npm run dev    # http://localhost:3536
```
