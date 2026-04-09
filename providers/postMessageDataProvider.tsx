"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { data as defaultSurfaceData } from "@/app/data2";
import { setActiveScreenInSurface } from "@/components/body/deletethisafterdemo";

const PARENT_ORIGIN = process.env.NEXT_PUBLIC_SURFACE_PARENT_ORIGIN?.trim() || null;
const ALLOWED_ORIGINS = (process.env.NEXT_PUBLIC_SURFACE_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const MESSAGE_TYPE = "SURFACE_DATA";
const ACK_TYPE = "SURFACE_DATA_ACK";
const READY_TYPE = "READY";
const READY_RETRY_MS = 500;
const READY_MAX_ATTEMPTS = 20;

type SurfaceDataContextValue = {
  surface: unknown;
  setActiveScreenId: (screenId: string) => void;
};

const SurfaceDataContext = createContext<SurfaceDataContextValue>({
  surface: defaultSurfaceData,
  setActiveScreenId: () => {},
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isAllowedOrigin(origin: string) {
  if (ALLOWED_ORIGINS.length > 0) return ALLOWED_ORIGINS.includes(origin);
  if (PARENT_ORIGIN) return origin === PARENT_ORIGIN;
  return true;
}

export function SurfaceDataProvider({ children }: { children: ReactNode }) {
  const [surface, setSurface] = useState<unknown>(defaultSurfaceData);
  const lastRevisionRef = useRef(-1);
  const trustedOriginRef = useRef<string | null>(PARENT_ORIGIN);
  const hasReceivedPayloadRef = useRef(false);

  const setActiveScreenId = (screenId: string) => {
    setSurface((prevSurface: unknown) => setActiveScreenInSurface(prevSurface, screenId));
  };

  useEffect(() => {
    const isEmbedded = window.parent !== window;
    if (!isEmbedded) return;

    let readyAttempts = 0;
    let readyTimer: number | null = null;

    const sendReady = () => {
      const targetOrigin = trustedOriginRef.current ?? "*";
      window.parent.postMessage({ type: READY_TYPE }, targetOrigin);
      readyAttempts += 1;
    };

    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      if (!isAllowedOrigin(event.origin)) return;

      const trustedOrigin = trustedOriginRef.current;
      if (trustedOrigin && trustedOrigin !== event.origin) return;

      const messageData = isRecord(event.data) ? event.data : null;
      if (!messageData || messageData.type !== MESSAGE_TYPE) return;
      if (!isRecord(messageData.payload)) return;

      const revision = typeof messageData.revision === "number" ? messageData.revision : 0;
      if (revision <= lastRevisionRef.current) return;

      setSurface(messageData.payload);
      lastRevisionRef.current = revision;
      hasReceivedPayloadRef.current = true;
      trustedOriginRef.current = event.origin;

      if (readyTimer !== null) {
        window.clearInterval(readyTimer);
        readyTimer = null;
      }

      if (event.source && "postMessage" in event.source) {
        (event.source as Window).postMessage({ type: ACK_TYPE, revision }, event.origin);
      }
    };

    sendReady();
    readyTimer = window.setInterval(() => {
      if (hasReceivedPayloadRef.current || readyAttempts >= READY_MAX_ATTEMPTS) {
        if (readyTimer !== null) {
          window.clearInterval(readyTimer);
          readyTimer = null;
        }
        return;
      }

      sendReady();
    }, READY_RETRY_MS);

    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      if (readyTimer !== null) window.clearInterval(readyTimer);
    };
  }, []);

  return (
    <SurfaceDataContext.Provider value={{ surface, setActiveScreenId }}>
      {children}
    </SurfaceDataContext.Provider>
  );
}

export function useSurfaceData() {
  return useContext(SurfaceDataContext);
}
