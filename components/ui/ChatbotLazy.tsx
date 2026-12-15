"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/* The chatbot's code (and its answer text) loads only once the page is idle,
   so it never competes with the first paint or the hero animation. */
const Chatbot = dynamic(() => import("@/components/ui/Chatbot"), { ssr: false });

export default function ChatbotLazy() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 3500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 2000);
    return () => clearTimeout(t);
  }, []);

  return ready ? <Chatbot /> : null;
}
