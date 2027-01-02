"use client";

import { useEffect, useRef } from "react";

// Brings a painted picture to life without cutting anything out of it: a small WebGL shader bends
// the painting in place, so garlands, flowers and plants sway, water ripples and lamps flicker, and nothing
// is ever uncovered behind them. The plain picture stays underneath for reduced motion or no WebGL.
//
// All positions are in pixels of the 900 x 700 picture.
// sway:   [x, half width, y where it is fixed, y of its free end, how far it swings, seconds per swing, phase]
// ripple: [left, top, right, bottom] of the water
// glow:   [x, y, radius x, radius y, strength] around lamps, candles and fairy lights
const LIFE = {
  "/img/psd/day-mehendi.webp": {
    sway: [
      [220, 50, 142, 262, 15, 4, 0], // jasmine loops
      [670, 50, 142, 268, 15, 4.3, 2],
      [290, 48, 108, 233, 13, 3.6, 1], // vines
      [593, 46, 108, 235, 13, 3.8, 3.4],
      [618, 62, 402, 312, 12, 4.8, 0.5], // the peacock's head and neck
      [715, 62, 455, 655, 7, 4.8, 2], // its tail
      [245, 66, 485, 375, 10, 3.9, 2.2], // flowers by the sofa
      [716, 40, 445, 335, 8, 4.2, 4], // flowers on the right
      [238, 80, 545, 690, 7, 4.5, 1.2], // the green shawl
    ],
    glow: [[570, 590, 45, 90, 0.9]],
  },
  "/img/psd/day-haldi.webp": {
    sway: [
      [390, 68, 84, 150, 12, 3.8, 0], // swags
      [520, 64, 84, 152, 12, 3.9, 2],
      [285, 72, 130, 246, 14, 4.1, 1], // strings and vines
      [605, 68, 128, 246, 14, 4.3, 3],
      [594, 26, 325, 610, 7, 4.6, 1.4], // marigolds on the pavilion
      [215, 76, 385, 270, 10, 3.9, 2.6], // flowers on the left
      [265, 86, 560, 402, 12, 4.3, 0.8],
      [168, 52, 425, 690, 10, 4.9, 4], // the yellow drape
    ],
  },
  "/img/psd/day-garba.webp": {
    sway: [
      [230, 115, 642, 696, 8, 3, 0], // the dhol's tassels
      [200, 64, 20, 108, 6, 3.9, 1], // bougainvillea
      [715, 64, 20, 108, 6, 4.1, 3],
    ],
    ripple: [325, 500, 740, 577],
    glow: [
      [455, 165, 215, 80, 0.7], // fairy lights
      [195, 479, 45, 85, 0.5], // lanterns
      [718, 615, 60, 80, 0.45],
      [430, 445, 320, 75, 0.45], // the far shore and pavilions
    ],
  },
  "/img/psd/day-vivah.webp": {
    sway: [
      [240, 58, 133, 285, 14, 4.1, 0], // jasmine strings
      [650, 58, 133, 285, 14, 4.3, 2.4],
      [168, 44, 210, 340, 12, 3.8, 1.2],
      [722, 42, 210, 340, 12, 3.9, 3.6],
      [262, 40, 586, 720, 8, 3.6, 2], // garlands on the rose bowl
    ],
    ripple: [292, 625, 594, 692],
    glow: [
      [160, 370, 65, 55, 0.7], // candles
      [200, 505, 60, 45, 0.6], // lights in the tree
      [430, 560, 200, 55, 0.5], // the city
      [443, 658, 155, 40, 0.7], // floating diyas
      [745, 655, 50, 60, 0.5],
    ],
  },
  "/img/psd/day-farewell.webp": {
    sway: [
      [800, 48, 208, 330, 10, 4.1, 0], // chandelier
      [80, 54, 0, 185, 10, 3.9, 1.5], // jasmine
      [790, 130, 720, 535, 10, 4.6, 3], // banana leaves
    ],
    glow: [[800, 280, 50, 60, 0.5]],
  },
};

const W = 900;
const H = 700;
const SWAYS = 10;
const GLOWS = 5;

const VERT = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `precision highp float;
varying vec2 uv;
uniform sampler2D pic;
uniform float t;
uniform vec4 sa[${SWAYS}];
uniform vec3 sb[${SWAYS}];
uniform vec4 rip;
uniform vec4 ga[${GLOWS}];
uniform float gb[${GLOWS}];
void main() {
  vec2 q = uv * vec2(${W}., ${H}.);
  vec2 d = vec2(0.);
  for (int i = 0; i < ${SWAYS}; i++) {
    if (sb[i].x == 0.) continue;
    // k: 0 where the piece is fixed, 1 at its free end, easing back to still just past it
    float k = (q.y - sa[i].z) / (sa[i].w - sa[i].z);
    float along = pow(clamp(k, 0., 1.), 1.4) * (1. - smoothstep(1.02, 1.4, k));
    float across = 1. - smoothstep(.55, 1., abs(q.x - sa[i].x) / sa[i].y);
    float a = t * 6.2832 / sb[i].y + sb[i].z;
    // the free end trails a little behind, with a lighter second breeze on top
    d.x += sb[i].x * along * across * (.8 * sin(a - k * .7) + .2 * sin(a * 2.3 + 1.));
  }
  if (rip.z > 0.) {
    vec2 e = smoothstep(vec2(0.), vec2(14., 10.), q - rip.xy) * smoothstep(vec2(0.), vec2(14., 10.), rip.zw - q);
    float m = e.x * e.y;
    d += m * vec2(2.2 * sin(q.y * .42 - t * 2.4) + .8 * sin(q.y * .9 + t * 1.7), .9 * sin(q.x * .06 + q.y * .3 + t * 2.));
  }
  vec3 c = texture2D(pic, (q - d) / vec2(${W}., ${H}.)).rgb;
  // only the bright, warm paint inside a glow flickers
  float lit = smoothstep(.62, .95, c.r) * smoothstep(.08, .3, c.r - c.b * .75);
  float g = 0.;
  for (int i = 0; i < ${GLOWS}; i++) {
    if (gb[i] == 0.) continue;
    float r = length((q - ga[i].xy) / ga[i].zw);
    g += gb[i] * (1. - smoothstep(.6, 1., r));
  }
  float f = .6 * sin(t * 2.6 + q.x * .07 + q.y * .05) + .4 * sin(t * 5.1 - q.x * .11 + q.y * .03);
  c *= 1. + lit * g * f * .8;
  gl_FragColor = vec4(c, 1.);
}`;

function start(canvas, image, life) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, code);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const at = (n) => gl.getUniformLocation(prog, n);
  const pad = (list, count, size) => {
    const out = new Float32Array(count * size);
    out.set(list.flat());
    return out;
  };
  const { sway = [], ripple = [0, 0, 0, 0], glow = [] } = life;
  gl.uniform4fv(at("sa"), pad(sway.map((s) => s.slice(0, 4)), SWAYS, 4));
  gl.uniform3fv(at("sb"), pad(sway.map((s) => s.slice(4)), SWAYS, 3));
  gl.uniform4fv(at("rip"), ripple);
  gl.uniform4fv(at("ga"), pad(glow.map((g) => g.slice(0, 4)), GLOWS, 4));
  gl.uniform1fv(at("gb"), pad(glow.map((g) => g[4]), GLOWS, 1));
  const time = at("t");
  return {
    draw(s) {
      gl.uniform1f(time, s);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    end: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

// poster: the picture's name in LIFE; src: the file to show (a copy without its chandelier, on some
// days); active: false while another picture is showing
export default function LivingPicture({ poster, src, active = true }) {
  const box = useRef(null);
  const running = useRef(active);

  useEffect(() => {
    running.current = active;
  }, [active]);

  useEffect(() => {
    const life = LIFE[poster];
    if (!life || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = box.current;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    canvas.className = "absolute inset-0 h-full w-full object-cover object-top";
    let scene = null;
    let frame = 0;
    let last = 0;
    let seen = true;
    let gone = false;
    const loop = (ms) => {
      frame = requestAnimationFrame(loop);
      if (!seen || !running.current || ms - last < 30) return; // about 30 frames a second is plenty
      last = ms;
      scene.draw(ms / 1000);
    };
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    const image = new Image();
    image.onload = () => {
      if (gone) return;
      scene = start(canvas, image, life);
      if (!scene) return;
      scene.draw(performance.now() / 1000);
      host.appendChild(canvas);
      io.observe(host);
      frame = requestAnimationFrame(loop);
    };
    // if the phone takes the graphics away, fall back to the plain picture
    canvas.addEventListener("webglcontextlost", () => {
      cancelAnimationFrame(frame);
      canvas.remove();
    });
    image.src = src;
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      scene?.end();
      canvas.remove();
    };
  }, [poster, src]);

  return (
    <div ref={box} className="absolute inset-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
    </div>
  );
}
