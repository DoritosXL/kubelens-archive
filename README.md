# Kubelens

A visual, story-driven way to learn Kubernetes and Istio. One living scene grows a
beat at a time: run a pod, break things, scale, switch a computer off, add a
service mesh, and watch the cluster react. Rest your pointer on anything (or click
it) to have it explained.

Built with React, Vite and TypeScript on the [dstark](https://dstark.vercel.app)
design system.

Desktop only: it is explored with a mouse. Phones, tablets and windows narrower
than 1000px get a short notice instead.

## Run it

```bash
yarn
yarn dev        # http://localhost:5173
yarn test       # unit tests: simulation + story rules (Vitest)
yarn e2e        # end-to-end: full playthrough, layout, interactions (Playwright)
yarn build      # type-check and production build
```

Keys: `→` next, `←` back, `Esc` unpin or close the menu. Press `Esc` three times
quickly to unlock every beat.

The menu (top right) has the story so far and the simulation speed.

The light on the visitors' screen switches **live traffic**. Green (pulsing):
requests move through the scene as dots. Red: paused, nothing moves; hover a
Service (or the visitors) to see its routes as still arrows in the same colours:
blue visitors, green mTLS, dashed plain calls, red with a cross when blocked.
Pausing is also the low-power view: it removes the scene's busiest animation.

## The story

| Chapter | Beats |
| --- | --- |
| The basics | node, cluster, control plane, container, pod, Deployment, self-healing, scaling, node failure |
| Talking to each other | pod IPs, Services, load balancing, declarative YAML, autoscaling |
| A helper in every pod | Istio, Envoy sidecars, mTLS, strict mode, the cost of sidecars |
| One helper per computer | ambient mode, ztunnel, waypoint proxies, sidecar vs ambient side by side |

## How it's built

```
src/
  sim/         pure simulation: state, reducer, tick rules, layout geometry, saved progress
  story/       beats (all narration), inspect copy, app colours
  components/  scene (nodes, pods, cards), narrative panel, traffic layer, menu
  hooks/       hover/click inspection, keyboard-pressable controls
  config.ts    timings and limits
```

- **Simulation.** `sim/sim.ts` is a pure reducer. The app ticks it every 300 ms
  with the current time; it moves pods through their lifecycle and runs the
  Deployment controllers, scheduler, autoscaler and sidecar/ambient rollouts.
  `goTo` builds the world for each beat. Beats are referred to by id
  (`at('node-fails')`), never by index.
- **Beats.** Each beat has narration and, optionally, an action. Action beats
  complete once the cluster has caught up with the action (every pod running or
  stuck waiting for room, rollouts finished), then the after line and the Next
  marker appear. Passive beats complete after a pause.
- **Inspection.** Anything with `data-explain="kind:id"` can be inspected. Copy
  lives in `story/info.ts`, with live status per kind.
- **Traffic.** The traffic layer reads anchor positions from the DOM and animates
  request dots along SVG paths. Dots move with `transform` keyframes sampled from
  each path, and the "do this next" pulse animates only opacity and scale, so the
  browser runs both on the compositor instead of repainting every frame. The
  simulation pauses while the tab is in the background. With live traffic off,
  `stillRoutes` draws the same routes as arrows for the hovered Service.

## Adding a beat

1. Add it to `BEATS` in `src/story/beats.ts` with a unique `id`. Give it an `act`
   if the user has to do something.
2. If the scene needs state for it, add the field to `SimState`, an action to the
   reducer, and set the field in `goTo` so jumping to any beat from the menu works.
3. Put the button in `Narrative.tsx`, and any new inspectable thing in
   `story/info.ts`.
4. Add a unit test in `src/sim/sim.test.ts`, and the beat's action and checks to
   `STEPS` in `e2e/story.spec.ts` (the suite fails if a beat has no entry).

End-to-end tests run on Playwright's fake clock, so time only moves when a test
advances it. Run `npx playwright install chromium` once before `yarn e2e`.

The original design handoff is in `design_handoff_kubelens/`.
