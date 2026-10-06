"use client";

import { useEffect, useRef } from "react";

/**
 * Fond du hero en WebGL brut (aucune librairie 3D) :
 * fumée volumétrique + faisceau de lumière laiton qui suit le curseur.
 * - rendu à résolution réduite (la fumée est douce, l'upscale est invisible)
 * - pause hors écran / onglet caché
 * - image fixe si prefers-reduced-motion
 */

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for(int i=0;i<5;i++){ v += a*noise(p); p = r*p*2.02; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / uRes.y;
  float t = uTime * 0.045;

  // Fumée : domain warping
  vec2 q = vec2(fbm(p*1.6 + vec2(0.0, -t)), fbm(p*1.6 + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p*1.9 + 3.0*q + vec2(1.7, 9.2) + t*0.6), fbm(p*1.9 + 3.0*q + vec2(8.3, 2.8) - t*0.4));
  float smoke = fbm(p*1.4 + 2.6*r + vec2(0.0, uScroll*1.5));
  smoke = smoothstep(0.25, 0.95, smoke);

  // Source lumineuse (suit doucement le curseur)
  vec2 lp = vec2(0.42, 0.38) + uMouse*vec2(0.35, 0.22);
  vec2 d = p - lp;
  float glow = exp(-dot(d, d) * 3.2);

  // Faisceau diagonal type projecteur de studio
  vec2 dir = normalize(vec2(-0.55, -1.0));
  vec2 rel = p - (lp + vec2(0.1, 0.6));
  float along = dot(rel, dir);
  float across = abs(rel.x*dir.y - rel.y*dir.x);
  float beam = smoothstep(0.32 + along*0.22, 0.0, across) * smoothstep(-0.2, 0.6, along) * exp(-along*0.9);

  float light = glow*0.9 + beam*0.55;
  float lit = smoke * light;

  vec3 ink = vec3(0.039, 0.039, 0.035);
  vec3 cool = vec3(0.12, 0.12, 0.125);
  vec3 brass = vec3(0.78, 0.60, 0.34);

  vec3 col = ink;
  col += cool * smoke * 0.5;
  col += brass * lit * 1.05;
  col += brass * glow * 0.06;

  // Fondu au scroll
  col *= 1.0 - uScroll*0.65;

  // Vignettage
  float vig = smoothstep(1.25, 0.25, length((uv - 0.5) * vec2(1.25, 1.0)));
  col *= mix(0.35, 1.0, vig);

  // Dither anti-banding
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0 * 2.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function HeroShader({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      canvas.dataset.fallback = "true";
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.dataset.fallback = "true";
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uScroll = gl.getUniformLocation(prog, "uScroll");

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = mobile ? 0.4 : 0.55;

    const resize = () => {
      const w = Math.max(1, Math.floor(canvas.clientWidth * scale));
      const h = Math.max(1, Math.floor(canvas.clientHeight * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Gyroscope léger sur mobile : pas de permission requise sur Android
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      mouse.tx = Math.max(-1, Math.min(1, e.gamma / 30));
      mouse.ty = Math.max(-1, Math.min(1, (45 - e.beta) / 30));
    };
    if (mobile) window.addEventListener("deviceorientation", onTilt, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) loop();
    });
    io.observe(canvas);

    let raf = 0;
    const start = performance.now();
    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      const sc = Math.min(1, window.scrollY / window.innerHeight);
      gl.uniform1f(uTime, reduced ? 12 : (performance.now() - start) / 1000 + 12);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, sc);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      cancelAnimationFrame(raf);
      if (!visible || document.hidden) return;
      draw();
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    const onVis = () => !document.hidden && loop();
    document.addEventListener("visibilitychange", onVis);
    loop();
    canvas.dataset.ready = "true";

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`h-full w-full opacity-0 transition-opacity duration-[2000ms] data-[ready=true]:opacity-100 ${className}`}
    />
  );
}
