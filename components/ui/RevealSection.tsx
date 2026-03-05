"use client";
import { useReveal } from "@/lib/useReveal";
import { ReactNode } from "react";

export function RevealSection({ children }: { children: ReactNode }) {
  useReveal();
  return <>{children}</>;
}
