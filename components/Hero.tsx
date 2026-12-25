import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";
import { FaDownload, FaLocationArrow } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="top-10 left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="top-28 left-28 h-[8-vh] w-[50vw]" fill="blue" />
      </div>

      <div className="h-screen w-full dark:bg-black bg-white dark:bg-grid-white/[0.08] bg-grid-black/[0.2]  flex items-center justify-center absolute top-0 left-0">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <p className="text-center md:tracking-wider text-sm md:text-lg lg:text-2xl">
            Hello Welcome!
          </p>
          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="I'm Firyal, a Software Engineer (Front End)"
          />

          <div className="flex flex-col md:flex-row items-center md:gap-4 w-full md:w-auto justify-center">
            <a href="#projects">
              <MagicButton
                title="Show my Work"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            <a
              href="/firyal-huwaida-fauzi-cv.pdf"
              download="Firyal-Huwaida-Fauzi-CV.pdf"
            >
              <MagicButton
                title="Download CV"
                icon={<FaDownload />}
                position="right"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
