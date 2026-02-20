"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu } from "lucide-react";
import { LineShadowText } from "@/components/line-shadow-text";
import { ShimmerButton } from "@/components/shimmer-button";

export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-black">
        {/* Flowing wave rays overlay */}
        <div className="absolute inset-0">
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1200 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="neonPulse1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,255,255,1)" />
                <stop offset="30%" stopColor="rgba(94,224,168,1)" />
                <stop offset="70%" stopColor="rgba(62,207,142,0.8)" />
                <stop offset="100%" stopColor="rgba(62,207,142,0)" />
              </radialGradient>
              <radialGradient id="neonPulse2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="25%" stopColor="rgba(94,224,168,0.9)" />
                <stop offset="60%" stopColor="rgba(45,168,110,0.7)" />
                <stop offset="100%" stopColor="rgba(45,168,110,0)" />
              </radialGradient>
              <radialGradient id="neonPulse3" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,255,255,1)" />
                <stop offset="35%" stopColor="rgba(94,224,168,1)" />
                <stop offset="75%" stopColor="rgba(45,168,110,0.6)" />
                <stop offset="100%" stopColor="rgba(45,168,110,0)" />
              </radialGradient>
              <radialGradient id="heroTextBg" cx="30%" cy="50%" r="70%">
                <stop offset="0%" stopColor="rgba(62,207,142,0.15)" />
                <stop offset="40%" stopColor="rgba(94,224,168,0.08)" />
                <stop offset="80%" stopColor="rgba(45,168,110,0.05)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
              <filter
                id="heroTextBlur"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="12" result="blur" />
                <feTurbulence
                  baseFrequency="0.7"
                  numOctaves={4}
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="saturate"
                  values="0"
                  result="monoNoise"
                />
                <feComponentTransfer in="monoNoise" result="alphaAdjustedNoise">
                  <feFuncA type="discrete" tableValues="0.03 0.06 0.09 0.12" />
                </feComponentTransfer>
                <feComposite
                  in="blur"
                  in2="alphaAdjustedNoise"
                  operator="multiply"
                  result="noisyBlur"
                />
                <feMerge>
                  <feMergeNode in="noisyBlur" />
                </feMerge>
              </filter>
              <linearGradient
                id="backgroundFade1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(0,0,0,0)" />
                <stop offset="20%" stopColor="rgba(62,207,142,0.15)" />
                <stop offset="80%" stopColor="rgba(62,207,142,0.15)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </linearGradient>
              <linearGradient
                id="threadFade1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                <stop offset="15%" stopColor="rgba(62,207,142,0.8)" />
                <stop offset="85%" stopColor="rgba(62,207,142,0.8)" />
                <stop offset="100%" stopColor="rgba(0,0,0,1)" />
              </linearGradient>
              <linearGradient
                id="threadFade2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                <stop offset="12%" stopColor="rgba(94,224,168,0.7)" />
                <stop offset="88%" stopColor="rgba(94,224,168,0.7)" />
                <stop offset="100%" stopColor="rgba(0,0,0,1)" />
              </linearGradient>
              <linearGradient
                id="threadFade3"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgba(0,0,0,1)" />
                <stop offset="18%" stopColor="rgba(45,168,110,0.8)" />
                <stop offset="82%" stopColor="rgba(45,168,110,0.8)" />
                <stop offset="100%" stopColor="rgba(0,0,0,1)" />
              </linearGradient>
              <filter
                id="neonGlow"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g>
              <ellipse
                cx="300"
                cy="350"
                rx="400"
                ry="200"
                fill="url(#heroTextBg)"
                filter="url(#heroTextBlur)"
                opacity="0.6"
              />
              <ellipse
                cx="350"
                cy="320"
                rx="500"
                ry="250"
                fill="url(#heroTextBg)"
                filter="url(#heroTextBlur)"
                opacity="0.4"
              />
              <ellipse
                cx="400"
                cy="300"
                rx="600"
                ry="300"
                fill="url(#heroTextBg)"
                filter="url(#heroTextBlur)"
                opacity="0.2"
              />

              {[
                {
                  id: "t1",
                  d: "M50 720 Q200 590 350 540 Q500 490 650 520 Q800 550 950 460 Q1100 370 1200 340",
                  sw: 0.8,
                  op: 0.8,
                  dur: "4s",
                  r: 2,
                  p: "neonPulse1",
                  f: "threadFade1",
                },
                {
                  id: "t2",
                  d: "M80 730 Q250 620 400 570 Q550 520 700 550 Q850 580 1000 490 Q1150 400 1300 370",
                  sw: 1.5,
                  op: 0.7,
                  dur: "5s",
                  r: 3,
                  p: "neonPulse2",
                  f: "threadFade2",
                },
                {
                  id: "t3",
                  d: "M20 710 Q180 580 320 530 Q460 480 600 510 Q740 540 880 450 Q1020 360 1200 330",
                  sw: 1.2,
                  op: 0.8,
                  dur: "4.5s",
                  r: 2.5,
                  p: "neonPulse1",
                  f: "threadFade3",
                },
                {
                  id: "t4",
                  d: "M120 740 Q280 640 450 590 Q620 540 770 570 Q920 600 1070 510 Q1220 420 1350 390",
                  sw: 0.6,
                  op: 0.6,
                  dur: "5.5s",
                  r: 1.5,
                  p: "neonPulse3",
                  f: "threadFade1",
                },
                {
                  id: "t5",
                  d: "M60 725 Q220 600 380 550 Q540 500 680 530 Q820 560 960 470 Q1100 380 1280 350",
                  sw: 1.0,
                  op: 0.7,
                  dur: "4.2s",
                  r: 2.2,
                  p: "neonPulse2",
                  f: "threadFade2",
                },
                {
                  id: "t6",
                  d: "M150 735 Q300 660 480 610 Q660 560 800 590 Q940 620 1080 530 Q1220 440 1400 410",
                  sw: 1.3,
                  op: 0.6,
                  dur: "5.2s",
                  r: 2.8,
                  p: "neonPulse1",
                  f: "threadFade3",
                },
                {
                  id: "t7",
                  d: "M40 715 Q190 585 340 535 Q490 485 630 515 Q770 545 910 455 Q1050 365 1250 335",
                  sw: 0.9,
                  op: 0.8,
                  dur: "4.8s",
                  r: 2,
                  p: "neonPulse3",
                  f: "threadFade1",
                },
                {
                  id: "t8",
                  d: "M100 728 Q260 630 420 580 Q580 530 720 560 Q860 590 1000 500 Q1140 410 1320 380",
                  sw: 1.4,
                  op: 0.7,
                  dur: "5.8s",
                  r: 3,
                  p: "neonPulse2",
                  f: "threadFade2",
                },
                {
                  id: "t9",
                  d: "M30 722 Q170 595 310 545 Q450 495 590 525 Q730 555 870 465 Q1010 375 1180 345",
                  sw: 0.5,
                  op: 0.6,
                  dur: "6s",
                  r: 1.2,
                  p: "neonPulse1",
                  f: "threadFade3",
                },
                {
                  id: "t10",
                  d: "M90 732 Q240 625 390 575 Q540 525 680 555 Q820 585 960 495 Q1100 405 1300 375",
                  sw: 1.1,
                  op: 0.8,
                  dur: "4.3s",
                  r: 2.5,
                  p: "neonPulse3",
                  f: "threadFade1",
                },
                {
                  id: "t16",
                  d: "M85 719 Q235 605 385 555 Q535 505 675 535 Q815 565 955 475 Q1095 385 1320 355",
                  sw: 1.5,
                  op: 0.9,
                  dur: "4.1s",
                  r: 3.2,
                  p: "neonPulse2",
                  f: "threadFade1",
                },
                {
                  id: "t28",
                  d: "M50 720 Q195 750 350 710 Q505 670 645 690 Q785 710 925 650 Q1065 590 1200 340",
                  sw: 1.5,
                  op: 0.9,
                  dur: "4.3s",
                  r: 3.1,
                  p: "neonPulse3",
                  f: "threadFade1",
                },
                {
                  id: "t36",
                  d: "M50 720 Q240 715 400 675 Q560 635 700 655 Q840 675 980 615 Q1120 555 1200 340",
                  sw: 1.5,
                  op: 0.9,
                  dur: "4.0s",
                  r: 3.2,
                  p: "neonPulse2",
                  f: "threadFade3",
                },
              ].map((t) => (
                <g key={t.id}>
                  <path
                    id={t.id}
                    d={t.d}
                    stroke={`url(#${t.f})`}
                    strokeWidth={t.sw}
                    fill="none"
                    opacity={t.op}
                  />
                  <circle
                    r={t.r}
                    fill={`url(#${t.p})`}
                    opacity={1}
                    filter="url(#neonGlow)"
                  >
                    <animateMotion dur={t.dur} repeatCount="indefinite">
                      <mpath href={`#${t.id}`} />
                    </animateMotion>
                  </circle>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Header Navigation */}
      <header className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-4 lg:px-12">
        {/* Logo lettermark */}
        <div className="flex items-center gap-2.5 pl-3 sm:pl-6 lg:pl-12">
          <div className="relative w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <span className="text-white font-black text-lg leading-none tracking-tight">
              F
            </span>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-black" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight hidden sm:block">
            Folio
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <a
            href="#"
            className="text-white/80 hover:text-white transition-colors text-sm lg:text-base"
          >
            Features
          </a>
          <a
            href="#"
            className="text-white/80 hover:text-white transition-colors text-sm lg:text-base"
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-white/80 hover:text-white transition-colors text-sm lg:text-base"
          >
            About us
          </a>
          <a
            href="#"
            className="text-white/80 hover:text-white transition-colors text-sm lg:text-base"
          >
            Contact
          </a>
        </nav>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="w-6 h-6" />
        </button>

        <ShimmerButton className="hidden md:flex bg-emerald-500 hover:bg-emerald-600 text-white px-4 lg:px-6 py-2 rounded-xl text-sm lg:text-base font-medium shadow-lg">
          Deploy Now
        </ShimmerButton>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-sm border-b border-white/10 z-20">
          <nav className="flex flex-col space-y-4 px-6 py-6">
            <a
              href="#"
              className="text-white/80 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#"
              className="text-white/80 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-white/80 hover:text-white transition-colors"
            >
              About us
            </a>
            <a
              href="#"
              className="text-white/80 hover:text-white transition-colors"
            >
              Contact
            </a>
            <ShimmerButton className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium shadow-lg w-fit">
              Deploy Now
            </ShimmerButton>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-start justify-start sm:justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-12 max-w-6xl pt-4 sm:-mt-12 lg:-mt-24 pl-6 sm:pl-12 lg:pl-20">
        {/* Trial Badge */}
        <div className="mb-4 sm:mb-8">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 sm:px-4 py-2">
            <span className="text-white text-xs md:text-xs">
              Try 14 days trial free
            </span>
          </div>
        </div>

        <h1 className="text-white text-4xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-8xl font-bold leading-tight mb-4 sm:mb-6 text-balance">
          Build a Portfolio
          <br />
          in{" "}
          <LineShadowText className="italic font-light" shadowColor="white">
            Minutes
          </LineShadowText>
        </h1>

        <p className="text-white/70 text-sm sm:text-base md:text-sm lg:text-2xl mb-6 sm:mb-8 max-w-2xl text-pretty">
          Join a Community of Digital Artists
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          Sharing Breathtaking Landscapes.
        </p>

        <Button className="group relative bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base md:text-xs lg:text-lg font-semibold flex items-center gap-2 backdrop-blur-sm border border-emerald-400/30 shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5">
          Get Started
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 group-hover:-rotate-12 transition-transform duration-300" />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Button>
      </main>
    </div>
  );
}
