"use client";
import dynamic from "next/dynamic";

const SparklesCore = dynamic(
  () => import("./Sparkles").then((mod) => mod.SparklesCore),
  { ssr: false }
);

export default SparklesCore;
