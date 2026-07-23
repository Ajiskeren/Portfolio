"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Lanyard from "./component/Lanyard";
import RotatingText from "./component/RotatingText";
import GlitchText from "./component/GlitchText";
import SplitText from "./component/SplitText";
import BlurText from "./component/BlurText";
import AnimatedContent from "./component/AnimatedContent";
import ShapeGrid from "./component/ShapeGrid";
import GradientText from "./component/GradientText";
import MetaBalls from "./component/MetaBalls";
import CircularText from "./component/CircularText";
import ScrollVelocity from "./component/ScrollVelocity";
import LetterGlitch from "./component/LetterGlitch";
import LightPillar from "./component/LightPillar";
import { MorphingText } from "@/components/ui/morphing-text";
import LimeButton from "./component/LimeButton";
import IntroLoader from "@/components/IntroLoader";
import { useFullpageScroll } from "@/hooks/useFullpageScroll";
import ProfileCard from "./component/ProfileCard";
import DecryptedText from "./component/DecryptedText";
import { LineShadowText } from "@/components/ui/line-shadow-text";

const SECTION_COUNT = 2; // hanya section 1 & 2 yang overlap

export default function Home() {
  const [introDone, setIntroDone] = useState(false);
  const activeIndex = useFullpageScroll(SECTION_COUNT, introDone);

  return (
    <>
      <IntroLoader onFinish={() => setIntroDone(true)} />

      {/* Container fullpage - HANYA section 1 & 2 */}
      <div className="h-screen w-full overflow-hidden relative bg-[#19222D]">
        {/* SECTION 1 - HOME */}
        <section className="absolute inset-0 h-screen w-full overflow-hidden z-10 isolate">
          <div className="absolute top-0 right-0 bottom-0 w-full h-full">
            {introDone && (
              <LightPillar
                topColor="#5227FF"
                bottomColor="#FF9FFC"
                intensity={1}
                rotationSpeed={0.3}
                glowAmount={0.002}
                pillarWidth={3}
                pillarHeight={0.4}
                noiseIntensity={0.5}
                pillarRotation={25}
                interactive={false}
                mixBlendMode="screen"
                quality="high"
              />
            )}
          </div>

          <div className="container mx-auto h-full relative z-10">
            <div className="grid grid-cols-12 h-full">
              <div className="col-span-6">
                <div className="flex items-center h-full">
                  <div className="flex flex-col gap-6">
                    <AnimatedContent
                      distance={100}
                      direction="vertical"
                      reverse={false}
                      duration={0.8}
                      ease="power3.out"
                      initialOpacity={0}
                      animateOpacity
                      scale={1}
                      threshold={0.1}
                      delay={0}
                    >
                      <div className="flex item-center gap-2">
                        <h1 className="text-2xl text-white font-bold">
                          I'm Ready For Job
                        </h1>
                        <RotatingText
                          texts={[
                            "fullstack developer",
                            "Web development",
                            "Web programing",
                            "Ai development",
                          ]}
                          mainClassName="px-2 sm:px-2 md:px-3 bg-[#C6F10E] text-black overflow-hidden py-0.5 sm:py-1 justify-center rounded-lg text-2xl font-bold inline-flex transition-all"
                          staggerFrom="last"
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          exit={{ y: "-120%" }}
                          staggerDuration={0.025}
                          splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                          transition={{
                            type: "spring",
                            damping: 30,
                            stiffness: 400,
                          }}
                          rotationInterval={2000}
                        />
                      </div>
                    </AnimatedContent>
                    <div className="flex flex-col items-start">
                      <SplitText
                        text="What's up? I'm"
                        className="text-5xl font-semibold text-start text-[#ffffff]"
                        delay={50}
                        duration={1.25}
                        ease="power3.out"
                        splitType="chars"
                        from={{ opacity: 0, y: 40 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="-100px"
                        textAlign="center"
                      />
                      <MorphingText
                        texts={["M. Aziz Jaya", "Axis"]}
                        className="text-[#C6F10E] text-7xl md:text-7xl lg:text-7xl h-32"
                      />
                    </div>
                    <div className="flex items-center">
                      <LimeButton>Contact Me!</LimeButton>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-6 relative">
                {introDone && (
                  <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} />
                )}
                <div className="absolute top-10 right-10">
                  <CircularText
                    text="Aku Smansa*MBG*Axis*"
                    onHover="speedUp"
                    spinDuration={20}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <motion.section
          className="absolute inset-0 h-screen w-full z-20 bg-[#0F3040] no-scrollbar"
          style={{ willChange: "transform" }}
          initial={{ y: "100%" }}
          animate={{ y: activeIndex >= 1 ? "0%" : "100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-full h-full shadow-[0_-40px_80px_rgba(0,0,0,0.6)] overflow-hidden no-scrollbar">
            <div className="container mx-auto h-full flex flex-col">
              <div className="grid grid-cols-12 h-full  justify-center items-center relative">
                <div className="col-span-8">
                  <div className="flex flex-row">
      <h1 className="text-5xl text-[#C6F10E] leading-none font-semibold tracking-tighter text-balance sm:text-6xl md:text-7xl lg:text-8xl">
        About {' '}
        <LineShadowText className="italic -" shadowColor="#C6F10E">
          ME!
        </LineShadowText>
      </h1>
                  </div>
                        <BlurText
  text="Hi! I'm M. Aziz Jaya (Ajis), a 15-year-old student from Lampung aspiring to become a professional programmer. I specialize in building modern web applications and bots using React, TypeScript, Tailwind CSS, Python, and Node.js, with projects ranging from portfolio sites to custom music players. When I'm not writing code, I love unwinding by listening to Spotify, watching anime, or gaming in GTA SAMP (JGRP), Minecraft, and Mobile Legends. What started as pure curiosity has now become my absolute favorite way to think logically, solve problems, and bring my creative ideas to life."
  delay={20}
  animateBy="words"
  direction="top"
  className="text-2xl mb-8 text-[#C6F10E]"
/>
                </div>
                <div className="col-span-4 flex justify-center">
                  <ProfileCard
                    name="Javi A. Torres"
                    title="Software Engineer"
                    handle="javicodes"
                    status="Online"
                    contactText="Contact Me"
                    avatarUrl="/assets/ryo.png"
                    showUserInfo={true}
                    enableTilt={true}
                    enableMobileTilt={true}
                    onContactClick={() => console.log("Contact clicked")}
                    behindGlowColor="rgba(125, 190, 255, 0.67)"
                    iconUrl="/assets/iconpattern.png"
                    behindGlowEnabled
                    innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      {/* SECTION 3 - DI LUAR container fullpage, scroll NORMAL, "melanjutkan" section 2 */}
      <section className="min-h-screen w-full bg-[#0D1117] relative z-0">
        <div className="grid grid-cols-12 h-full">
          <div className="col-span-6">
            <h1 className="text-white">anjay</h1>
            <h1 className="text-white">anjay</h1>
            <h1 className="text-white">anjay</h1>
          </div>
          <div className="col-span-6"></div>
        </div>
      </section>
    </>
  );
}
