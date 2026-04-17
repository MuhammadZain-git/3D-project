# Reactive 3D Particle System

A modular, real-time interactive 3D web application utilizing **Three.js** and **MediaPipe**. This application captures hand gestures from your webcam and dynamically maps them to beautiful, generative 3D particle physics.

## Project Structure

The project has been modularized for easier maintenance and extension:

- **`index.html`**: The main presentation layer importing styles and scripts.
- **`css/style.css`**: All stylistic aspects, employing a modern "glassmorphism" aesthetic.
- **`js/main.js`**: Orchestrator executing the main animation loop and mapping UI events.
- **`js/ParticleSystem.js`**: Core class for WebGL rendering alongside logic outlining shape transformations (Hearts, Lotus, Saturn, Buddha, Fireworks). 
- **`js/HandTracker.js`**: Abstraction over the MediaPipe API that computes continuous hand "tension" from your webcam.

## Features Let Loose

1. **Gestural Reaction Mapping**: Clenching your hand drives a compression algorithm triggering explosions, and opening your hand expands and breathes life into the system.
2. **Smooth Shape Interpolation**: 25,000 distinct geometries flawlessly reshape back and forth between defined templates.
3. **No-Build Required**: Relies entirely on vanilla ES6 JavaScript Modules leveraging CDN imports instead of bundling pipelines.

## How To Run

Because the project relies on **native ES6 Modules** (`<script type="module">`), modern browsers require you to serve this folder via an HTTP server, as opposed to opening the file locally (`file://`).

**Option A (Node.js)**
1. Open a terminal in this directory.
2. Run `npx http-server -p 8080`.
3. Browse to `http://localhost:8080`.

**Option B (Python)**
1. Open a terminal in this directory.
2. Run `python -m http.server 8080`.
3. Browse to `http://localhost:8080`.

*(Always grant webcam access to visualize the interactions!)*
