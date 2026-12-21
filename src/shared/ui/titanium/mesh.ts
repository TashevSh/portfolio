// The artwork uses a 1580 × 996 coordinate system. Each edge starts with
// a point, followed by two controls and an endpoint per Bézier segment.
export type Edge = [number, number, ...number[]];

type Patch = {
  edges: [Edge, Edge];
  face: number;
  start?: number;
  end?: number;
};

export type Scene = {
  patches: Patch[];
  lighting: string;
  ridges: string;
  shadows: string;
};

function point(edge: Edge, segment: number, t: number) {
  const start = segment * 6;
  const s = 1 - t;
  function axis(i: number) {
    return (
      s ** 3 * edge[i] +
      3 * s * s * t * edge[i + 2] +
      3 * s * t * t * edge[i + 4] +
      t ** 3 * edge[i + 6]
    );
  }
  return [axis(start), axis(start + 1)];
}

export function createMesh({ patches }: Scene) {
  const vertices: number[] = [];
  const indices: number[] = [];

  const steps = 96;
  const rows = 56;
  for (const patch of patches) {
    const { edges, face } = patch;
    const first = patch.start ?? 0;
    const last = patch.end ?? (edges[0].length - 2) / 6;
    const start = vertices.length / 4;
    const columns = (last - first) * steps;

    for (let i = 0; i <= columns; i++) {
      const segment = Math.min(first + Math.floor(i / steps), last - 1);
      const t = i / steps + first - segment;
      const a = point(edges[0], segment, t);
      const b = point(edges[1], segment, t);
      for (let j = 0; j <= rows; j++) {
        const v = j / rows;
        const x = a[0] + v * (b[0] - a[0]);
        const y = a[1] + v * (b[1] - a[1]);
        vertices.push(x, y, v, face);
        if (i < columns && j < rows) {
          const p = start + i * (rows + 1) + j;
          const q = p + rows + 1;
          indices.push(p, q, p + 1, p + 1, q, q + 1);
        }
      }
    }
  }

  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}
