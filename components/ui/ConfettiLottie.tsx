"use client";
import dynamic from "next/dynamic";
import animationData from "@/data/confetti.json";

const Lottie = dynamic(() => import("react-lottie"), { ssr: false });

export default function ConfettiLottie({ copied }: { copied: boolean }) {
  return (
    <Lottie
      options={{
        loop: copied,
        autoplay: copied,
        animationData,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid slice",
        },
      }}
    />
  );
}
