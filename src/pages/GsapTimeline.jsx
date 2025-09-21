import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

const GsapTimeline = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const boxRef = useRef(null);
  const timelineRef = useRef();

  useGSAP(() => {
    // Use the parent container for width
    const container = boxRef.current?.parentElement;
    if (!container) return;
    const barWidth = container.offsetWidth;
    const boxWidth = 80; // w-20 = 80px
    const stepGap = (barWidth - boxWidth) / 2; // left and right from center

    const tl = gsap.timeline({ repeat: 0, yoyo: false, repeatDelay: 0 });
    timelineRef.current = tl;
    // 1. Go left (square)
    tl.to(boxRef.current, {
      x: -stepGap,
      borderRadius: "20px",
      scale: 1,
      duration: 0.8,
      ease: "power1.inOut",
    });
    // 2. Turn to circle and return to center (square)
    tl.to(boxRef.current, {
      borderRadius: "50%",
      duration: 0.4,
      ease: "power1.inOut",
    });
    tl.to(boxRef.current, {
      x: 0,
      borderRadius: "20px",
      duration: 0.8,
      ease: "power1.inOut",
    });
    // 3. Go right (circle)
    tl.to(boxRef.current, {
      borderRadius: "50%",
      duration: 0.4,
      ease: "power1.inOut",
    });
    tl.to(boxRef.current, {
      x: stepGap,
      borderRadius: "50%",
      duration: 0.8,
      ease: "power1.inOut",
    });
    // 4. Return to center (square)
    tl.to(boxRef.current, {
      borderRadius: "20px",
      duration: 0.4,
      ease: "power1.inOut",
    });
    tl.to(boxRef.current, {
      x: 0,
      borderRadius: "20px",
      duration: 0.8,
      ease: "power1.inOut",
      onComplete: () => {
        gsap.set(boxRef.current, { x: 0, scale: 1, borderRadius: "20px", background: "" });
      },
    });
    gsap.set(boxRef.current, { x: 0 });
  }, []);

  return (
    <main className="min-h-screen max-w-full flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-blue-950 p-4">
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
        <div className="w-full flex justify-start mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/80 text-zinc-200 hover:bg-zinc-700 hover:text-white transition border border-zinc-700 shadow-sm text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            Back to Homepage
          </Link>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-fuchsia-400 to-blue-400 drop-shadow-lg tracking-tight text-center mb-8 select-none">
          GSAP <span className="text-white">.timeline()</span> Animation
        </h1>
        <div className="w-full flex flex-col gap-6">
          <div className="group flex flex-col h-full p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-zinc-800 shadow-lg transition-all duration-200">
            <p className="text-zinc-400 text-sm mb-4 leading-snug">
              The <code className="bg-yellow-900/40 px-1 rounded">gsap.timeline()</code> method is used to create a timeline instance that can be used to manage multiple animations. It is similar to <code className="bg-yellow-900/40 px-1 rounded">gsap.to()</code>, <code className="bg-yellow-900/40 px-1 rounded">gsap.from()</code>, and <code className="bg-yellow-900/40 px-1 rounded">gsap.fromTo()</code>, but is used to manage multiple animations together.
            </p>
            <p className="text-zinc-500 text-xs mb-4">
              Read more about the{' '}
              <a
                href="https://greensock.com/docs/v3/GSAP/gsap.timeline()"
                target="_blank"
                rel="noreferrer noopener nofollow"
                className="text-yellow-300 underline hover:text-yellow-400 transition"
              >
                gsap.timeline()
              </a>{' '}method.
            </p>
            <div className="flex flex-col items-center justify-center mt-4 w-full gap-4">
              <div className="flex flex-col gap-4 w-full max-w-xs">
                <button
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 px-4 rounded-lg transition-all duration-200 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => {
                    if (!timelineRef.current) return;
                    timelineRef.current.pause(0);
                    timelineRef.current.play(0);
                    setIsPlaying(true);
                  }}
                >
                  Animate the Box
                </button>
                <button
                  className="flex-1 bg-yellow-700 hover:bg-yellow-800 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => {
                    if (!timelineRef.current) return;
                    if (timelineRef.current.paused()) {
                      timelineRef.current.play();
                      setIsPlaying(true);
                    } else {
                      timelineRef.current.pause();
                      setIsPlaying(false);
                    }
                  }}
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>
              </div>
              <div className="relative h-40 w-full flex items-center justify-center overflow-visible">
                <div
                  ref={boxRef}
                  id="yellow-box"
                  className="w-20 h-20 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-xl shadow-xl border-2 border-yellow-200"
                  style={{ position: "relative" }}
                />
              </div>
            </div>
          </div>
        </div>
        <footer className="mt-12 text-zinc-600 text-xs text-center opacity-60 select-none">
          &copy; {new Date().getFullYear()} GSAP Animation Playground all rights reserved by Sumeet.
        </footer>
      </div>
    </main>
  );
};

export default GsapTimeline;
