"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import { cn } from "@/lib/utils";

/* three.js is ~150 KB, so the 3D scene loads only after the page has loaded
   and fades in; the hero text never waits for it. */
const HeroScene = dynamic(() => import("@/components/fx/HeroScene"), { ssr: false });

export default function HeroSceneLazy({ className }: { className?: string }) {
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    /* Start the scene only after the page has loaded and the main thread is
       free (or on the first scroll/touch), so it never slows the first paint. */
    let done = false;
    let t: ReturnType<typeof setTimeout> | undefined;
    const events = ["pointerdown", "pointermove", "scroll", "keydown", "touchstart"] as const;
    const go = () => {
      if (done) return;
      done = true;
      cleanup();
      // WebGL may be missing (old devices, some privacy modes): then skip the scene
      try {
        const c = document.createElement("canvas");
        if (!(c.getContext("webgl2") || c.getContext("webgl"))) return;
      } catch {
        return;
      }
      const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1));
      idle(() => setReady(true));
    };
    const cleanup = () => {
      if (t) clearTimeout(t);
      window.removeEventListener("load", onLoad);
      events.forEach((e) => window.removeEventListener(e, go));
    };
    const onLoad = () => {
      t = setTimeout(go, window.innerWidth < 768 ? 3500 : 1200);
    };
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return cleanup;
  }, []);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setShown(true), 80);
    return () => clearTimeout(t);
  }, [ready]);

  return (
    <div
      aria-hidden="true"
      className={cn("transition-opacity duration-[1500ms] ease-out", shown ? "opacity-100" : "opacity-0", className)}
    >
      {ready && <HeroScene className="h-full w-full" />}
    </div>
  );
}
