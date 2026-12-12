// Decorative pitch diagram for the hero, drawn in metres like Pitch View's radar:
// x across ±52.5, y across ±34, centre spot at the origin. One made-up moment of
// play: crimson attacking to the right, the other side shifting toward the ball.
// Each player is [x, y, dx, dy], where (dx, dy) is the last few metres it moved.
const CRIMSON = [
  [-46, 0, 0, 0],
  [-18, -10, 3, 0],
  [-16, 9, 3, 0],
  [-2, -27, 5, 0],
  [0, 26, 6, -1],
  [-6, 1, 3, 0],
  [8, -12, 5, 1],
  [12, 10, 5, 2],
  [28, -25, 6, 0],
  [31, 22, 6, -3],
  [34, 3, 5, -2],
];

// The winger at the bottom right carries the ball: it sits a few metres ahead of
// the player along its run, toward the corner of the box, and moves with it.
const CARRIER = 9;
const BALL_AHEAD = 3.2;

const CREAM = [
  [49, 2, 0, 1],
  [37, -16, 1, 2],
  [38, -5, 1, 2],
  [38, 6, 1, 3],
  [37, 17, 1, 3],
  [25, -18, 2, 2],
  [24, -6, 2, 2],
  [25, 5, 2, 3],
  [24, 16, 2, 3],
  [8, -3, 0, 1],
  [5, 9, 0, 2],
];

// Penalty arcs meet the box edge 7.31 m either side of the centre line.
const ARC_Y = 7.31;

const Player = ({ p, i, team, ball = false }) => {
  const [x, y, dx, dy] = p;
  const run = Math.hypot(dx, dy);
  // Each player drifts a little along its run, on its own clock.
  const style = {
    "--dx": `${dx * 0.3}px`,
    "--dy": `${dy * 0.3}px`,
    animationDuration: `${5 + ((i * 7) % 5)}s`,
    animationDelay: `-${(i * 13) % 7}s`,
  };
  return (
    <g className={`player ${team}`} style={style}>
      {(dx !== 0 || dy !== 0) && <line className="trail" x1={x - dx} y1={y - dy} x2={x} y2={y} />}
      <circle cx={x} cy={y} r={1.3} />
      {ball && (
        <circle
          className="ball"
          cx={x + (dx / run) * BALL_AHEAD}
          cy={y + (dy / run) * BALL_AHEAD}
          r={0.7}
        />
      )}
    </g>
  );
};

export const PitchArt = () => (
  <svg className="pitch-art" viewBox="-56 -37 112 74" aria-hidden="true" focusable="false">
    {Array.from({ length: 10 }, (_, i) =>
      i % 2 ? <rect key={i} className="stripe" x={-52.5 + i * 10.5} y={-34} width={10.5} height={68} /> : null
    )}
    <g className="lines">
      <rect x={-52.5} y={-34} width={105} height={68} />
      <line x1={0} y1={-34} x2={0} y2={34} />
      <circle cx={0} cy={0} r={9.15} />
      <rect x={-52.5} y={-20.16} width={16.5} height={40.32} />
      <rect x={36} y={-20.16} width={16.5} height={40.32} />
      <rect x={-52.5} y={-9.16} width={5.5} height={18.32} />
      <rect x={47} y={-9.16} width={5.5} height={18.32} />
      <path d={`M -36 ${-ARC_Y} A 9.15 9.15 0 0 1 -36 ${ARC_Y}`} />
      <path d={`M 36 ${-ARC_Y} A 9.15 9.15 0 0 0 36 ${ARC_Y}`} />
      <rect x={-54.5} y={-3.66} width={2} height={7.32} />
      <rect x={52.5} y={-3.66} width={2} height={7.32} />
    </g>
    <g className="spots">
      <circle cx={0} cy={0} r={0.4} />
      <circle cx={-41.5} cy={0} r={0.4} />
      <circle cx={41.5} cy={0} r={0.4} />
    </g>
    {CREAM.map((p, i) => (
      <Player key={`b${i}`} p={p} i={i + 11} team="away" />
    ))}
    {CRIMSON.map((p, i) => (
      <Player key={`a${i}`} p={p} i={i} team="home" ball={i === CARRIER} />
    ))}
  </svg>
);
