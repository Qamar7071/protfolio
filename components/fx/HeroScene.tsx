"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* -------------------------------------------------------------------------- */
/*  HeroScene — a slowly turning "neural globe" in real 3D (three.js):        */
/*  points on a sphere wired to their nearest neighbours, a wireframe         */
/*  icosahedron shell and a tilted orbit ring. Follows the mouse, takes its   */
/*  colours from the theme, pauses off screen, and stays still for people     */
/*  who prefer reduced motion.                                                */
/* -------------------------------------------------------------------------- */
const readColor = (name: string) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);
  return new THREE.Color(v[0] / 255, v[1] / 255, v[2] / 255);
};

/** round, soft point sprite */
const makeDot = () => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.9)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

export default function HeroScene({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    /* ---------- renderer / camera ---------- */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const world = new THREE.Group();
    scene.add(world);
    world.rotation.x = 0.35;

    /* ---------- points on a sphere (Fibonacci lattice) ---------- */
    const N = small ? 260 : 460;
    const R = 2.2;
    const pos = new Float32Array(N * 3);
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const v = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(R);
      pts.push(v);
      pos.set([v.x, v.y, v.z], i * 3);
    }
    const dotTex = makeDot();
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: small ? 0.07 : 0.06,
      map: dotTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    world.add(points);

    /* ---------- links to nearest neighbours ---------- */
    const seg: number[] = [];
    const K = 3;
    for (let i = 0; i < N; i++) {
      const near = pts
        .map((p, j) => ({ j, d: j === i ? Infinity : p.distanceToSquared(pts[i]) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, K);
      for (const { j } of near) {
        if (j > i) seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
      }
    }
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    const linesMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.22, depthWrite: false });
    const lines = new THREE.LineSegments(linesGeo, linesMat);
    world.add(lines);

    /* ---------- architectural shell + orbit ---------- */
    const shellMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.16 });
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(R * 1.32, 1), shellMat);
    scene.add(shell);

    const ringMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 1.55, 0.008, 8, 220), ringMat);
    ring.rotation.set(1.15, 0.3, 0);
    scene.add(ring);

    const moonMat = new THREE.MeshBasicMaterial();
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 20), moonMat);
    scene.add(moon);

    /* ---------- theme colours ---------- */
    const applyTheme = () => {
      const brand = readColor("--brand");
      const brand2 = readColor("--brand-2");
      const dark = document.documentElement.classList.contains("dark");
      pointsMat.color = brand.clone().lerp(brand2, 0.35);
      linesMat.color = brand;
      linesMat.opacity = dark ? 0.26 : 0.2;
      shellMat.color = brand2;
      shellMat.opacity = dark ? 0.18 : 0.13;
      ringMat.color = brand2;
      moonMat.color = new THREE.Color("#f59e0b");
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    /* ---------- size ---------- */
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    /* ---------- interaction ---------- */
    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    /* ---------- loop ---------- */
    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;
    const render = () => {
      const t = clock.getElapsedTime();
      world.rotation.y = t * 0.12 + target.x;
      world.rotation.x += (0.35 + target.y - world.rotation.x) * 0.05;
      shell.rotation.y = -t * 0.06;
      shell.rotation.x = 0.2 + target.y * 0.5;
      ring.rotation.z = t * 0.15;
      const a = t * 0.6;
      moon.position.set(Math.cos(a) * R * 1.55, 0, Math.sin(a) * R * 1.55).applyEuler(ring.rotation);
      // fade and sink as the hero scrolls away
      const s = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      el.style.opacity = String(1 - s * 0.85);
      world.position.y = s * 0.8;
      renderer.render(scene, camera);
    };
    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || document.hidden) return;
      running = true;
      clock.start();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(el);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    render(); // first frame right away (and the only one for reduced motion)
    el.dataset.ready = "true";

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      dotTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} aria-hidden="true" className={className} />;
}
