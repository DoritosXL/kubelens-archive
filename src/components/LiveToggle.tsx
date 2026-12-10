interface Props {
  on: boolean;
  onChange: (on: boolean) => void;
}

/**
 * The live light on the visitors' screen. Green (pulsing): simulated traffic
 * flows as moving dots. Red: paused, so nothing moves; hover a Service to see
 * its routes as still arrows. The label carries the meaning; the dot is the cue.
 */
export function LiveToggle({ on, onChange }: Props) {
  return (
    <button
      type="button"
      className="kl-live"
      data-on={on}
      aria-pressed={on}
      aria-label={on ? 'Live traffic: on. Pause to stop the moving requests.' : 'Live traffic: paused. Turn on to simulate moving requests.'}
      title={on ? 'Live traffic (click to pause)' : 'Traffic paused: hover a Service to see its routes (click to go live)'}
      onClick={e => {
        e.stopPropagation(); // don't pin the visitors' explanation
        onChange(!on);
      }}
    >
      <span className="kl-live__dot" aria-hidden />
    </button>
  );
}
