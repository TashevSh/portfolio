import { fragment, vertex } from "./shaders";
import { createMesh, type Scene } from "./mesh";

// Bound the cost of multisampling on large Retina and 4K displays.
const MAX_PIXELS = 4_000_000;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function createRenderer(canvas: HTMLCanvasElement, scene: Scene) {
  const gl = canvas.getContext("webgl2", {
    alpha: true, antialias: true, depth: false, powerPreference: "low-power",
  });
  if (!gl) return null;
  const program = gl.createProgram();
  const position = compile(gl, gl.VERTEX_SHADER, vertex(scene));
  const surface = compile(gl, gl.FRAGMENT_SHADER, fragment(scene));
  if (!program || !position || !surface) {
    gl.deleteShader(position);
    gl.deleteShader(surface);
    gl.deleteProgram(program);
    return null;
  }
  gl.attachShader(program, position);
  gl.attachShader(program, surface);
  gl.linkProgram(program);
  gl.deleteShader(position);
  gl.deleteShader(surface);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const { vertices, indices } = createMesh(scene);
  const count = indices.length;
  const buffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();
  if (!buffer || !indexBuffer) {
    gl.deleteBuffer(buffer);
    gl.deleteBuffer(indexBuffer);
    gl.deleteProgram(program);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  const elapsed = gl.getUniformLocation(program, "elapsed");
  const pointer = gl.getUniformLocation(program, "pointer");

  return {
    resize() {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return false;
      const scale = Math.min(window.devicePixelRatio, Math.sqrt(MAX_PIXELS / (width * height)));
      const w = Math.max(1, Math.round(width * scale));
      const h = Math.max(1, Math.round(height * scale));
      if (w === canvas.width && h === canvas.height) return false;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      return true;
    },
    draw(seconds: number, x: number, y: number) {
      gl.uniform1f(elapsed, seconds);
      gl.uniform2f(pointer, x, y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteProgram(program);
    },
  };
}
