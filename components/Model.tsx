"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { SVGRenderer } from "three/examples/jsm/renderers/SVGRenderer.js";
import { gsap } from "gsap";
import { RotateCcw, RotateCw } from "lucide-react";

function build() {
  const root = new T.Group();
  const parts = Array.from({ length: 9 }, () => new T.Group());
  root.add(...parts);
  const [plot, plan, bases, frame, shell, skin, details, site, measure] = parts;
  const cream = 0xeee9db,
    ivory = 0xfffcf3,
    green = 0x244c43,
    bronze = 0xb67741,
    stone = 0xb7ab95,
    glass = 0x527277;
  const geometry = new T.BoxGeometry();
  const mats = new Map<number, T.MeshLambertMaterial>();
  function block(
    parent: T.Group,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    if (!mats.has(color)) mats.set(color, new T.MeshLambertMaterial({ color }));
    const obj = new T.Mesh(geometry, mats.get(color));
    obj.castShadow = true;
    obj.receiveShadow = true;
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    parent.add(obj);
    return obj;
  }
  block(site, 0xdadbc8, 0, -0.25, 0, 16, 0.4, 12.6);
  block(site, 0xd2c7b4, -2, -0.03, 4.6, 4, 0.08, 3.4);
  for (let n = 0; n < 6; n++) {
    let x = ((n % 3) - 1) * 4.8,
      z = n < 3 ? -2.7 : 2.7;
    block(plot, n === 4 ? 0xe0b368 : 0xb7c6ae, x, 0.02, z, 4.5, 0.12, 4.2);
    for (let v of [-1, 1]) {
      block(plot, green, x + v * 2.24, 0.115, z, 0.045, 0.05, 4.25);
      block(plot, green, x, 0.115, z + v * 2.1, 4.5, 0.05, 0.045);
    }
  }
  block(plot, 0x82918a, 0, 0, 0, 16, 0.12, 1.05);
  for (let x = -7; x <= 7; x++)
    block(plot, ivory, x, 0.08, 0, 0.46, 0.02, 0.055);
  for (let x of [-5, 0, 5])
    for (let z of [-3, 0, 3]) {
      block(bases, stone, x, -1.28, z, 1.85, 0.46, 1.85);
      block(bases, green, x, -0.53, z, 0.55, 1.25, 0.55);
      block(frame, green, x, 3, z, 0.32, 6, 0.32);
      if (z === 3) block(details, cream, x, 3, z, 0.43, 6, 0.44);
    }
  for (let y of [0, 3, 6]) {
    for (let x of [-5, 0, 5])
      block(y ? frame : bases, stone, x, y - 0.16, 0, 0.38, 0.45, 6.4);
    for (let z of [-3, 0, 3])
      block(y ? frame : bases, stone, 0, y - 0.16, z, 10.4, 0.45, 0.38);
    block(shell, ivory, 0, y + 0.1, 0.48, 11.3, 0.28, 8.1);
  }
  for (let y of [1.55, 4.55]) {
    block(skin, cream, 0, y, -3, 10, 2.8, 0.3);
    for (let x of [-5, 5]) block(skin, cream, x, y, 0, 0.29, 2.8, 6);
    for (let i = 0; i < 10; i++) {
      block(skin, glass, i - 4.5, y, 2.82, 0.965, 2.64, 0.12);
      block(skin, green, i - 5, y, 2.91, 0.07, 2.7, 0.08);
    }
    block(skin, bronze, -0.72, y, 3, 1.35, 2.7, 0.2);
    block(skin, stone, 2, y, 3, 2, 2.78, 0.77);
    for (let k = 0; k < 14; k++)
      block(details, bronze, -5 + 0.17 * k, y, 3.65, 0.09, 2.77, 0.33);
    for (let k = 0; k < 8; k++)
      block(details, bronze, 5.34, y, 0.38 + k * 0.34, 0.22, 2.67, 0.13);
    for (let i = 0; i < 2; i++)
      block(skin, glass, 5.15, y, -2 + i * 1.3, 0.05, 1.85, 1.22);
  }
  block(details, green, 0, 4.22, 4.39, 11.2, 0.075, 0.065);
  for (let i = -5; i <= 5; i++)
    block(details, green, i, 3.72, 4.39, 0.038, 1, 0.038);
  for (let i = 0; i < 3; i++)
    block(
      details,
      stone,
      -0.72,
      0.1 - i * 0.05,
      4.65 + i * 0.33,
      2.5,
      0.24 - i * 0.05,
      0.35,
    );
  for (let x of [-6.6, 6.6])
    for (let z = -4; z <= 4; z += 2) {
      block(details, 0x728965, x, 0.35, z, 1.13, 0.8, 1.9);
      block(details, 0x5c7750, x, 0.79, z, 0.9, 0.17, 1.7);
    }
  // Parapets, pergola and solar array on the finished terrace.
  for (const x of [-5.52, 5.52])
    block(details, ivory, x, 6.42, 0.48, 0.14, 0.38, 8);
  for (const z of [-3.45, 4.41])
    block(details, ivory, 0, 6.42, z, 11.1, 0.38, 0.14);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 2; k++) {
      const panel = block(
        details,
        0x355461,
        -3.8 + j * 1.45,
        6.44,
        -2.3 + k * 1.25,
        1.38,
        0.072,
        1.2,
      );
      panel.rotation.x = 0.18;
    }
  for (const x of [1.1, 4.6])
    for (const z of [-2.6, 0.2])
      block(details, bronze, x, 7.16, z, 0.14, 1.85, 0.14);
  for (let i = 0; i < 10; i++)
    block(details, bronze, 0.86 + i * 0.45, 8.06, -1.2, 0.18, 0.13, 3.5);
  for (let i = 0; i < 8; i++)
    block(details, stone, -3.15, 0.036, 4.91 + i * 0.24, 1.3, 0.05, 0.2);
  for (const z of [-2.6, 2.6])
    for (const x of [-5.3, 5.3]) {
      block(plot, ivory, x, 0.165, z, 0.16, 0.16, 0.16);
    }
  block(plan, ivory, 0, 0.1, 0, 10.4, 0.2, 6.5);
  for (let z of [-3, 3]) block(plan, green, 0, 0.4, z, 10, 0.4, 0.14);
  for (let x of [-5, 5]) block(plan, green, x, 0.4, 0, 0.14, 0.4, 6.1);
  for (let x of [-2, 2]) {
    block(plan, green, x, 0.4, -1, 0.14, 0.4, 4);
    block(plan, green, x, 0.4, 2.5, 0.14, 0.4, 1);
    block(plan, green, x * 1.75, 0.4, 0, 3, 0.4, 0.14);
    for (let z of [-1.5, 1.5]) {
      block(plan, 0xdfc399, x * 1.86, 0.27, z, 1.95, 0.14, 1.55);
      block(plan, ivory, x * 2.16, 0.38, z, 0.42, 0.09, 1.24);
    }
  }
  block(plan, stone, 0, 0.27, 0, 1.15, 0.18, 2);
  for (let v of [-1, 1]) {
    block(measure, bronze, v * 6.3, 0.25, 0, 0.055, 0.04, 9.9);
    block(measure, bronze, 0, 0.25, v * 4.9, 12.6, 0.04, 0.055);
    for (let w of [-1, 1])
      block(measure, green, v * 6.3, 0.25, w * 4.9, 0.19, 0.25, 0.19);
  }
  return {
    root,
    parts,
    dispose() {
      geometry.dispose();
      mats.forEach((m) => m.dispose());
    },
  };
}
export default function Model({
  stage,
  ta,
  valuation = false,
}: {
  stage: number;
  ta: boolean;
  valuation?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<{
    set: (stage: number, valuation: boolean) => void;
    rotate: (by: number) => void;
  } | null>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const el = box.current!;
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-11, 11, 9, -9, 0.1, 150);
    const { root, parts, dispose } = build();
    let renderer: T.WebGLRenderer | SVGRenderer;
    try {
      const gl = new T.WebGLRenderer({ antialias: true, alpha: true });
      gl.shadowMap.enabled = true;
      gl.shadowMap.type = T.PCFShadowMap;
      gl.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer = gl;
    } catch {
      try {
        renderer = new SVGRenderer();
        renderer.setPrecision(3);
      } catch {
        setFallback(true);
        dispose();
        return;
      }
    }
    const canvas = renderer.domElement;
    el.append(canvas);
    const light = new T.DirectionalLight(0xfff7ea, 2.25);
    light.position.set(-8, 16, 11);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    Object.assign(light.shadow.camera, {
      left: -13,
      right: 13,
      top: 13,
      bottom: -13,
      near: 0.5,
      far: 45,
    });
    light.shadow.camera.updateProjectionMatrix();
    light.shadow.normalBias = 0.035;
    scene.add(root, light, new T.HemisphereLight(0xffffff, 0xd7dfdc, 1.96));
    const state = { yaw: 0.63, tilt: 0.49, center: 2.25, size: 19.7 };
    function draw() {
      const { yaw, tilt, center, size } = state;
      const aspect = el.clientWidth / Math.max(1, el.clientHeight);
      const half = Math.max(size, 14.8 * aspect) / 2;
      camera.left = -half;
      camera.right = half;
      camera.top = half / aspect;
      camera.bottom = -half / aspect;
      camera.position.set(
        36 * Math.sin(yaw) * Math.cos(tilt),
        center + 36 * Math.sin(tilt),
        36 * Math.cos(yaw) * Math.cos(tilt),
      );
      camera.lookAt(0, center, 0);
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    const observer = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      draw();
    });
    observer.observe(el);
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 0.68;
    function set(n: number, val: boolean) {
      const show = [[0, 7], [1, 8], [2], [2, 3], [4, 5, 7], [4, 5, 6, 7]][n];
      if (val) show.push(8);
      parts.forEach((p, i) => {
        const visible = show.includes(i);
        gsap.killTweensOf(p.position);
        if (visible && !p.visible)
          gsap.fromTo(
            p.position,
            { y: i === 2 ? -2 : 2 },
            { y: 0, duration, ease: "power2.out", onUpdate: draw },
          );
        else p.position.y = 0;
        p.visible = visible;
      });
      gsap.to(state, {
        tilt: [0.95, 1.567, 0.56, 0.55, 0.47, 0.39][n],
        yaw: n < 2 ? 0 : 0.65,
        center: n < 2 ? 0 : n === 2 ? -0.7 : n === 5 ? 2.7 : 2.2,
        size: [18, 14, 16, 17, 21, 21][n],
        duration,
        onUpdate: draw,
        overwrite: true,
      });
      draw();
    }
    let start = 0,
      angle = 0,
      held = false;
    function down(e: PointerEvent) {
      held = true;
      start = e.clientX;
      angle = state.yaw;
      el.setPointerCapture(e.pointerId);
      gsap.killTweensOf(state, "yaw");
    }
    function move(e: PointerEvent) {
      if (held) {
        state.yaw = angle - (e.clientX - start) * 0.011;
        draw();
      }
    }
    function end() {
      held = false;
    }
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", end);
    api.current = {
      set,
      rotate: (by) => {
        gsap.to(state, {
          yaw: state.yaw + by,
          duration: duration * 0.6,
          overwrite: "auto",
          onUpdate: draw,
        });
      },
    };
    return () => {
      observer.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("lostpointercapture", end);
      gsap.killTweensOf(state);
      parts.forEach((p) => gsap.killTweensOf(p.position));
      dispose();
      light.shadow.dispose();
      if (renderer instanceof T.WebGLRenderer) renderer.dispose();
      canvas.remove();
      api.current = null;
    };
  }, []);
  useEffect(() => api.current?.set(stage, valuation), [stage, valuation]);
  if (fallback)
    return (
      <img
        src={stage < 5 ? "/drawing.webp" : "/villa.webp"}
        alt="Villa concept"
      />
    );
  return (
    <>
      <div
        className="canvas"
        role="img"
        aria-label={ta ? "கட்டிட மாதிரி" : "Rotatable conceptual building model"}
        ref={box}
      />
      <div className="rotate">
        <button
          aria-label="Rotate left"
          onClick={() => api.current?.rotate(-0.5)}
        >
          <RotateCcw size={17} />
        </button>
        <span>{ta ? "சுழற்ற இழுக்கவும்" : "Drag to rotate"}</span>
        <button
          aria-label="Rotate right"
          onClick={() => api.current?.rotate(0.5)}
        >
          <RotateCw size={17} />
        </button>
      </div>
    </>
  );
}
