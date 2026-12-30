"use client";

import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 p; uniform float t, mx, tilt, aspect, dist; varying float a, v;
void main() {
  float x = (p.x - .5) * 20., u = p.y - .5;
  float tw = x * .2 + t * .16 + .5 * sin(x * .17 - t * .1), w = 1.9 + 1.2 * sin(x * .26 + t * .13);
  vec3 q = vec3(x, u * w * cos(tw) * 2.1 + 1.15 * sin(x * .27 + t * .2) + .35 * sin(x * .62 - t * .17 + u * 2.) + mx * .25 * sin(x * .4),
    u * w * sin(tw) * 2.6 + .8 * sin(x * .33 + u * 3. + t * .21));
  q.xy = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * q.xy;
  v = p.y;
  a = smoothstep(0., .12, p.x) * smoothstep(1., .88, p.x) * (.16 + .5 * pow(abs(sin(tw + u * 1.3)), 3.));
  float depth = dist - q.z;
  gl_Position = vec4(q.x * 3.4874 / aspect, q.y * 3.4874, 0., depth);
}`;

const FRAGMENT = `
precision mediump float; varying float a, v;
void main() { gl_FragColor = vec4(mix(vec3(.25, .62, 1.), vec3(.72, .95, 1.), v), a); }`;

const POINTS = 220;

function lineVertices(lines: number) {
  const out = new Float32Array(lines * POINTS * 4);
  let n = 0;
  for (let i = 0; i < lines; i++)
    for (let j = 0; j < POINTS; j++)
      for (const k of [j, j + 1]) {
        out[n++] = k / POINTS;
        out[n++] = i / (lines - 1);
      }
  return out;
}

/** Fine 3D lines flowing on brand blue. Decorative: without WebGL the plain gradient shows. */
export function FlowLines({ tilt = -0.1, lines = 120 }: { tilt?: number; lines?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, lineVertices(lines), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const [t, mx, uTilt, aspect, dist] = ["t", "mx", "tilt", "aspect", "dist"].map(uniform);
    gl.uniform1f(uTilt, tilt);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, elapsed = 6, last = 0, pointer = 0, eased = 0;

    const draw = () => {
      gl.uniform1f(t, elapsed);
      gl.uniform1f(mx, eased);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.LINES, 0, lines * POINTS * 2);
    };
    const tick = (now: number) => {
      elapsed += last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      eased += (pointer - eased) * 0.03;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const play = (on: boolean) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (on && !still) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      if (!canvas.width || !canvas.height) return;
      const shape = canvas.width / canvas.height;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(aspect, shape);
      gl.uniform1f(dist, shape < 1 ? 13 : 9.5);
      draw();
    });
    const onScreen = new IntersectionObserver(([entry]) => play(entry.isIntersecting));
    const onMove = (event: PointerEvent) => {
      pointer = (event.clientX / innerWidth) * 2 - 1;
    };

    resize.observe(canvas);
    onScreen.observe(canvas);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      play(false);
      resize.disconnect();
      onScreen.disconnect();
      removeEventListener("pointermove", onMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [lines, tilt]);

  return (
    <div className="flow" aria-hidden="true">
      <canvas ref={ref} className="block h-full w-full" />
    </div>
  );
}
