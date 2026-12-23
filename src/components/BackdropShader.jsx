import React, { useEffect, useRef } from 'react';
import './BackdropShader.css';

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_scroll;
uniform float u_dpr;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  // Coordenadas del puntero en el mismo espacio normalizado
  vec2 ptr = (u_pointer * u_res - 0.5 * u_res) / min(u_res.x, u_res.y);
  float ptrDist = length(uv - ptr);
  float ptrPull = exp(-ptrDist * 1.65);

  // Rotación diagonal sutil para dar dirección ascendente a las ondas de luz
  mat2 rot = mat2(0.84, -0.54, 0.54, 0.84);
  vec2 p = rot * (uv * 1.28);
  p += (rot * (uv - ptr)) * (-0.22 * ptrPull);

  float scrollPhase = u_scroll * 0.00085;
  float t = u_time * 0.34;

  // Deformación armónica de 4 octavas (pliegues de seda / luz volumétrica)
  vec2 q = p;
  for (int i = 1; i <= 4; i++) {
    float fi = float(i);
    q.x += (0.42 / fi) * sin(fi * 2.05 * p.y + t + scrollPhase + fi * 1.35);
    q.y += (0.42 / fi) * cos(fi * 1.85 * p.x - t * 0.82 - scrollPhase * 0.65 + fi * 2.15);
    p = q;
  }

  // Capas de luz carmesí con valles oscuros profundos para proteger la lectura
  float waveA = 0.5 + 0.5 * sin(p.x * 2.1 + p.y * 1.55 - t * 0.75);
  float waveB = 0.5 + 0.5 * cos(p.x * 1.45 - p.y * 2.35 + t * 0.55);

  float silkWide = pow(waveA, 3.0);
  float silkCross = pow(waveB, 4.1);

  // Crestas brillantes tipo láser donde se pliega la luz
  float ridgeRaw = 1.0 - abs(sin(p.x * 1.85 + p.y * 1.3 - t * 0.62));
  float ridge = pow(max(0.0, ridgeRaw), 5.8);

  float ridge2Raw = 1.0 - abs(cos(p.x * 1.25 - p.y * 1.95 + t * 0.48));
  float ridge2 = pow(max(0.0, ridge2Raw), 7.2);

  // Energía lumínica combinada
  float energy = silkWide * 0.56 + silkCross * 0.42 + ridge * 0.88 + ridge2 * 0.56 + ptrPull * 0.22;

  // Viñeta suave en bordes extremos sin apagar el dramatismo central
  float radialMask = 1.0 - smoothstep(0.45, 1.65, length(uv * vec2(0.82, 0.95)));
  energy *= (0.58 + 0.48 * radialMask);

  // Paleta de estudio Unleash: obsidiana -> granate -> rojo puro -> cresta incandescente
  vec3 obsidian = vec3(0.020, 0.018, 0.022);
  vec3 garnet   = vec3(0.320, 0.006, 0.018);
  vec3 crimson  = vec3(0.820, 0.008, 0.016);
  vec3 scarlet  = vec3(1.000, 0.160, 0.090);

  vec3 col = obsidian;
  col = mix(col, garnet, smoothstep(0.14, 0.62, energy));
  col = mix(col, crimson, smoothstep(0.46, 1.02, energy));
  col += scarlet * (ridge * 0.42 + ridge2 * 0.28) * (0.55 + 0.45 * radialMask);

  // Halo focal interactivo bajo el cursor / centro en móvil
  col += crimson * (ptrPull * 0.18);

  // Retícula arquitectónica de precisión que solo refleja luz donde pasan las ondas rojas
  float cell = 72.0 * u_dpr;
  vec2 gCoord = gl_FragCoord.xy + vec2(0.0, -u_scroll * u_dpr * 0.32);
  vec2 gMod = mod(gCoord, cell);
  vec2 gDist = min(gMod, cell - gMod);
  float gridLine = 1.0 - smoothstep(0.0, 1.25 * u_dpr, min(gDist.x, gDist.y));

  // Puntos de cruce de la retícula
  float crossDot = (1.0 - smoothstep(0.0, 2.4 * u_dpr, length(gDist)));

  float gridLight = 0.035 + 0.26 * smoothstep(0.25, 0.95, energy);
  vec3 gridTint = mix(vec3(0.95, 0.92, 0.92), vec3(1.0, 0.28, 0.22), smoothstep(0.3, 0.9, energy));
  col += gridTint * gridLine * gridLight;
  col += vec3(1.0, 0.32, 0.25) * crossDot * (0.08 + 0.35 * smoothstep(0.35, 1.0, energy));

  // Dithering sutil para evitar bandas de color en pantallas OLED
  float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (noise - 0.5) * 0.014;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const BackdropShader = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) return undefined;

    const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uDpr = gl.getUniformLocation(program, 'u_dpr');

    let dpr = 1;
    let width = 1;
    let height = 1;

    const targetPtr = { x: 0.68, y: 0.62 };
    const currentPtr = { x: 0.68, y: 0.62 };
    let targetScroll = window.scrollY || 0;
    let currentScroll = targetScroll;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(window.innerWidth * dpr));
      height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    resize();

    const onPointerMove = (e) => {
      targetPtr.x = e.clientX / Math.max(1, window.innerWidth);
      targetPtr.y = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    };

    const onScroll = () => {
      targetScroll = window.scrollY || 0;
    };

    let rafId = 0;
    const start = performance.now();

    const render = (now) => {
      if (!document.hidden) {
        currentPtr.x += (targetPtr.x - currentPtr.x) * 0.06;
        currentPtr.y += (targetPtr.y - currentPtr.y) * 0.06;
        currentScroll += (targetScroll - currentScroll) * 0.12;

        const elapsed = reduceMotion ? 4.2 : (now - start) * 0.001;

        gl.uniform2f(uRes, width, height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uPointer, currentPtr.x, currentPtr.y);
        gl.uniform1f(uScroll, currentScroll);
        gl.uniform1f(uDpr, dpr);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="backdrop-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="backdrop-canvas" />
    </div>
  );
};

export default BackdropShader;
