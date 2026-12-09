# Handoff: Kubelens — a visual, story-driven Kubernetes learning app

## Overview
Kubelens teaches Kubernetes (and later Istio) through a single living scene. The user is guided by a short storyline instead of lessons/steps: one idea is introduced at a time, the scene grows to show it, and the user performs small actions (run a pod, delete a pod, scale, switch a node off, apply a manifest…) and watches the cluster react. Any element in the scene can be inspected by hovering ≥1s or clicking.

Target stack: **React + Vite + TypeScript**. The user attached a local folder `K` as the target codebase — inspect it first and follow its existing conventions; if it is empty, scaffold a fresh Vite React-TS app.

## About the Design Files
`Kubelens.dc.html` is a **design reference built in HTML** — a working prototype showing intended look, copy and behaviour. It is not production code. Recreate it as idiomatic React + TS components with a proper simulation module. The prototype's template (markup) is at the top of the file inside `<x-dc>`; the logic (`class Component`) with all story beats, copy, simulation rules and layout maths is in the `<script type="text/x-dc">` block at the bottom. Open the file in a browser to run it (it needs `support.js` and the `_ds/` folder next to it).

`Computer Options.dc.html` shows the node-illustration explorations; **1a (Monitor)** was chosen and is what Kubelens uses.

## Fidelity
**High-fidelity.** Colours, type, spacing, copy and animations are final. Match them closely. All visuals use the **Stark design system** (`dstark` on npm — `yarn add dstark`, `import 'dstark/styles'`, mount `<ChalkDefs />` once at the root). Use its `Button`, `Tabs`, `Badge`, `Card` components and the `.stark-chalk` pencil-border class rather than re-creating them.

## Guiding principles (from the user — keep these)
- No header, no footer, no "lesson X of Y", no Back/Continue buttons. It must feel like one continuous story/game, using the full screen.
- Text is minimal. Cut anything that isn't needed ("Rest your pointer on anything" — nothing more).
- Text appears with an **opacity fade**, never typewriter/word-by-word.
- Visuals must literally represent what happens (scaling adds pods to computers; killing a node empties its screen, etc.).
- Explanations never cover the scene: they replace the story text in the left panel.
- Action buttons in the left panel must stay usable; inspection never blocks them.

## Layout (single full-viewport screen)
Root: `height: 100vh; overflow: hidden; background: var(--surface-sunken)`; flex.
- **Wide (≥1000px, or ≥720px on the "Write it down" beat):** `flex-direction: row`.
  - **Narrative panel** (left): width `clamp(320px, 34vw, 400px)`, padding `40px 8px 40px 48px`, vertically centred column, gap 12px.
  - **Stage** (right): `flex: 1`, padding `56px 48px 96px 24px`, centres the scene, `overflow: hidden`.
- **Narrow:** `flex-direction: column`; narrative full-width, padding `28px 64px 4px 28px`; stage padding `12px 24px 88px`.
- **Scene fit:** the scene wrapper (`width: max-content`) is scaled with CSS `zoom` to fit the stage: `fit = clamp(0.3, min(availH/naturalH, availW/naturalW), max)` where max = 1.5 on beat 1, else 1.15. Only update when the change is >0.04 (prevents resize jitter). Recompute on a 300 ms tick / ResizeObserver.
- **Menu** (top-right, absolute, z 40): ghost icon button `☰`. Opens a 260px `stk-card` with: wordmark (“kube” + “lens” in `--brand`, 800/18px), "The story so far" list grouped by chapter (dot 8px: past `ink-700`, current `--brand`, future `ink-200`; reachable items = seen+1), Simulation speed `Tabs` (Slow/Normal/Fast = 1.8×/1×/0.5× durations), "Start over" button, "Keys: → next · ← back".
- **Next marker** (bottom-right, absolute: right 28, bottom 24): appears when the beat is complete. Right-aligned label stack ("NEXT" 12px/700 uppercase `--fg-3`, then next beat title in Lora italic 19px; for a new chapter: "New chapter: <name>") + 48px yellow (`--stark-yellow-300`) chalk circle with "→", pulsing. Fades in (`kl-in` 500ms, 700ms delay). No trail line.

## Narrative panel content
- Story mode: kicker (beat title, 12px/700, 0.08em, uppercase, `--fg-3`) → narration (Lora, 24px wide / 19px narrow, line-height 1.45, `--fg-1`, fade 500ms) → optional "after" line once the action is done (Nunito 600, 17/15px, yellow highlighter swipe: `background-size 0%→100% 42%`, 900ms, 300ms delay) → action buttons → on beat 1 only: "Rest your pointer on anything" (13px `--fg-3`).
- Inspect mode (hover ≥1s or click): kicker (e.g. "the matchmaker") → term (Nunito 800, 40/30px, yellow swipe 360ms) → description (Lora 22/18px) → optional live status (mono 13px `--fg-3`) → optional hint (14px/600 `--brand-press`) → "Click to pin" (13px `--fg-4`) when not pinned. All fades.
- Action buttons remain visible beneath both modes.

## The scene (top → bottom)
1. **App row** (beat ≥4): blue 96×40 "frontend" container chip + "your app"; from beat ≥13 a "visitors" mini browser window on the right.
2. **Cluster** container (beat ≥2): `.stark-chalk`, radius 16, padding `26px 24px 18px`, bg `--surface-canvas`, label "CLUSTER" notched into the top-left border.
3. **Top row** (beat ≥3, no wrap): Control plane card (chips: API server, etcd, Scheduler, Controller, + istiod after Istio install; chips flash yellow ~1.3s when that component acts, red on scheduling failure) · Deployment card (beat ≥7: "keep [−] N [+] copies running", status "3 of 3 running" green / "… · fixing…" orange) · Autoscaler card (HPA beats: busy bar, % per pod, "target 50%").
4. **Pending tray** (beat ≥5): dashed pill "waiting" + dashed pod chips.
5. **Service pills** (beat ≥13): pill per service (colour square, "Service", `name · clusterIP`).
6. **Nodes grid**: `repeat(min(3, n + addSlot), 232px)`, gap 28. Optional dashed "+ add a computer" tile (only on scaling/failure beats or while pods are pending).

### Node = Monitor (option 1a)
- Frame: 232px wide, `.stark-chalk`, radius 10, bg `--surface-raised`, padding `10px 10px 24px`.
- Screen: radius 4, bg `--stark-paper` (off: `--stark-ink-900`), inset 1.5px `ink-300` ring. Inside: 2-col grid, rows 52px, gap 8, padding 8 → pod slots (capacity 4 by default).
- Bottom-right of frame: 6px status LED (green `#2E9E64` with glow when on, `ink-300` off) + 16px round ⏻ power button (only functional on "A computer fails").
- Stand 36×22 `ink-300`; base 120×8 radius 4 `ink-700`; label below: node id (mono 14/700) + "3 of 4" / "off" (12px `--fg-3`).
- Hover copy notes that real nodes are headless; the screen is a window inside.

### Pod
`.stark-chalk` 1.5px stroke in app colour, radius 6, padding `4px 5px 5px`. Label ("pod", or pod IP in mono from chapter 2). Body: app container block (app colour, white mono 10px) + optional dark `envoy` sidecar block (30px, ink-800 bg, yellow text) once sidecars are on. Phases: Pending (tray), ContainerCreating (opacity .55, scale .82), Running (1, scale 1), Terminating (red tint, .15, scale .7), Unknown (dark grey, node off). Request hit → green tint/ring for 500ms. Red 18px ✕ delete badge top-right only on "delete" beats (pulses until done).

App colours: frontend `#1F6FEB` / soft `#EAF2FF`; cart `#7D5BD6`; curl (test pod) `ink-500`.

### Traffic layer
SVG overlay above the scene (pointer-events none). Faint lines Service→pods (purple for cart). Request dots (10px × fit, min 6) animate along a path via CSS `offset-path` (`kl-move`, ~1.4–1.5s ease-in-out): visitor → Service → pod (round-robin). Dot styles: visit = `--brand`; plain = paper white; mTLS = green with 3px glow; blocked = red, fades out at 70% of its path.

## Storyline (beats, copy verbatim)
Chapter **The basics**
1. A computer — "This is a computer. In Kubernetes, a computer that runs your apps is called a node."
2. More computers — "One computer can crash or fill up, so you use several. Together they form a cluster."
3. Someone in charge — "The computers only follow orders. The control plane decides what runs where."
4. Your app — "Your app is packaged as a container: code plus everything it needs, built into an image."
5. Into a pod — act **Run a pod** → "The scheduler picked a computer with room, and it started the container."
6. Pods are fragile — act delete → "Gone, and nothing replaced it. A lone pod has nobody looking after it."
7. A Deployment — "A Deployment says: always keep 3 copies running. A controller makes sure of it, all the time."
8. Break something — act delete → "A replacement appeared. The controller saw 2 instead of 3 and fixed it."
9. More copies — act scale (+ above 3) → full: "The computers are full. Add one and the waiting pods move in." / else "More pods, same computers."
10. A computer fails — act power off → "Its pods died with it. The Deployment recreated them on the computers still running."
11. That's the foundation — "Nodes, cluster, control plane, pods, Deployments. But pods keep changing. How does anything find them?"

Chapter **Talking to each other**
12. Moving targets — act delete → "New pod, new address. Anything using the old one is now talking to nobody."
13. A Service — "A Service is a stable address in front of your pods. It finds them by label, not by IP."
14. Visitors arrive — act **Let visitors in** → "Requests are spread across all pods."
15. Failure, unnoticed — act delete → "The Service skipped the dying pod and picked up its replacement. Nobody noticed."
16. Write it down — act apply: dark YAML card (`# shop.yaml`, Deployment frontend, `replicas: [−] N [+]` highlighted yellow) + **kubectl apply -f shop.yaml** button + note "not applied" / "in sync" → "You said what you want, not how. Kubernetes worked out the rest."
17. Let it run itself — act HPA: "How busy is it?" Tabs Quiet/Busy/Rush (load 100/250/400; desired = clamp(2..10, ceil(load/50)), applied every ~2.2s) → "The autoscaler changed the replica count. You didn't touch it."
18. Ready for a mesh — "That's how most apps run on Kubernetes. Next: Istio, and the helper it puts next to every pod."

Chapter **A helper in every pod** (Istio sidecar)
19. Another app — cart Deployment (2) + Service appear; frontend→cart calls.
20. Invisible traffic — calls are plain (white dots).
21. Install Istio — act **istioctl install** → istiod chip added.
22. The sidecar — act **Enable sidecars** → rolling restart, one pod at a time, new pods carry `envoy`.
23. Talking through proxies — sidecar↔sidecar calls turn green (mTLS).
24. No sidecar, no entry — curl test pod (no sidecar) sends plain calls; act **Require mTLS** → its calls turn red and are refused.
25. The price — end of chapter, leads to ambient mode (next chapter to build: ztunnel per node + waypoints + side-by-side vs sidecar).

Full exact copy for all beats and inspect texts lives in `BEATS` and `INFO` in the prototype logic.

## Interactions & behaviour
- **Inspect:** a delegated `mouseover` on the root finds the nearest `[data-explain]`; after `hoverDelay` (1000 ms) the panel switches to inspect mode. Click on a `[data-explain]` pins it instantly (yellow 3px `--stark-yellow-300` outline, offset 2–4px). Clicking empty space or Esc unpins. Clicks on buttons / `[data-action="1"]` never trigger inspect.
- **Beat completion:** act beats complete when the action is done (+1.4s); passive beats complete after `pathDelay` (4000 ms). Then the Next marker appears; → key or clicking it advances.
- **Travel transition:** scene animates out (`translate(-70px,-30px) scale(.96)`, opacity .25, 420ms) then snaps in from `translate(70px,30px) scale(1.03)` and eases to rest (700ms ease-out).
- **Keys:** → next (when ready), ← back, Esc unpin/close menu.
- **Cheat codes (invisible):** Esc ×3 within 900ms, or Konami (↑↑↓↓←→←→BA) → unlock all beats and open the menu.
- Pulse (`kl-pulse`: yellow ring 0→12px, 1.6s infinite) marks the one thing the user should touch next.

## Simulation (pure TS module recommended)
Tick every 300ms (× speed factor k):
- Node off → its pods become Unknown; Unknown for 2.6s·k → evicted (controller flash).
- Terminating removed after 0.7s·k; ContainerCreating → Running after 1.0s·k.
- Per Deployment (frontend, cart): live < desired → create Pending pods; live > desired → terminate (unscheduled first, newest first).
- Sidecar rollout: when injection on and nothing is starting, terminate one non-mesh owned pod; replacements are created with `mesh: true`.
- Scheduler: Pending pods older than 0.7s·k go to the ready node with the fewest pods under capacity (default 4); none → mark failed (scheduler chip red).
- HPA as above. Requests spawn every 60ms check: visitors (gap 650ms, or 900/380/170 by level), frontend→cart (900ms), curl→cart (1200ms).

## State
`beat, seen, did, didAt, beatAt, peek, pin, nodes[{id,on}], pods[{id,app,mesh,owner,node,phase,t,ip,failed}], deps, cartDeps, istio, inject, mtls, curl, traffic, level, hpa, draft, reqs[], acts{key:{t,warn}}, fit, wide, travel, menu, speed`. Suggest a reducer/Zustand store for the sim and a separate geometry hook (ResizeObserver + refs) for traffic paths.

## Design tokens (Stark)
Ink 50 `#F7F7F8` · 100 `#EEEEF1` · 200 `#DCDCE2` · 300 `#BFBFC8` · 400 `#95959F` · 500 `#6E6E78` · 600 `#4B4B53` · 700 `#34343A` · 800 `#1F1F23` · 900 `#131317`
Paper `#FAF7F1` · sunken `#F1ECE2` · raised `#FFFDF8` · deep `#E8E2D4`
Blue 50 `#EAF2FF` · 300 `#6FA4FF` · 500 `#1F6FEB` (brand) · 600 `#1858C7` · 700 `#11448F`
Red 500 `#D7443E` · Orange 500 `#E8893A` · Green 500 `#2E9E64` / 600 `#1F7A4D` · Purple 500 `#7D5BD6` · Yellow 300 `#F2D86A` (focus/highlighter)
Fonts: Nunito (sans), Lora (serif — narration), JetBrains Mono (ids, YAML)
Radii: 3 / 6 / 10 / 16 / pill. Shadows: `--shadow-card`, `--shadow-ambient-1..3`, button press shadow from dstark.

## Keyframes used
`kl-fade` opacity · `kl-in` translateY(10px)+blur→none · `kl-swipe` highlighter · `kl-pulse` yellow ring · `kl-move` offset-distance 0→100%.

## Assets
No images. All visuals are CSS/DOM + the Stark chalk SVG filter (`<ChalkDefs />`). Glyphs: ⏻ ✕ → ☰ − +.

## Files
- `Kubelens.dc.html` — the prototype (template + full logic).
- `Computer Options.dc.html` — node illustration options (1a chosen).
- `support.js` — runtime needed to open the .dc.html files in a browser.
- `_ds/…` — Stark design system CSS + bundle used by the prototypes.
