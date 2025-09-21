import React, { useRef, useState } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";

const GsapFromTo = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const boxRef = useRef(null);

  const handleClick = () => {
    if (!boxRef.current) return;
    setIsAnimating(true);
    gsap.fromTo(
      boxRef.current,
      { x: -120, scale: 0.5, opacity: 0.5, rotate: -180 },
      {
        x: 120,
        scale: 1,
        opacity: 1,
        rotate: 180,
        duration: 2,
        ease: "power1.inOut",
        onComplete: () => setIsAnimating(false),
      }
    );
  };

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
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-fuchsia-400 to-blue-400 drop-shadow-lg tracking-tight text-center mb-8 select-none">
          GSAP <span className="text-white">.fromTo()</span> Animation
        </h1>
        <div className="w-full flex flex-col gap-6">
          <div className="group flex flex-col h-full p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-zinc-800 shadow-lg transition-all duration-200">
            <p className="text-zinc-400 text-sm mb-4 leading-snug">
              The <code className="bg-red-900/40 px-1 rounded">gsap.fromTo()</code> method is used to animate elements from a new state to a new state. It is similar to <code className="bg-red-900/40 px-1 rounded">gsap.from()</code> and <code className="bg-red-900/40 px-1 rounded">gsap.to()</code>, but animates from a new state to a new state.
            </p>
            <p className="text-zinc-500 text-xs mb-4">
              Read more about the{' '}
              <a
                href="https://greensock.com/docs/v3/GSAP/gsap.fromTo()"
                target="_blank"
                rel="noreferrer noopener nofollow"
                className="text-red-300 underline hover:text-red-400 transition"
              >
                gsap.fromTo()
              </a>{' '}method.
            </p>
            <div className="flex flex-col items-center mt-4 w-full">
              <button
                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-8 rounded-lg transition-all duration-200 text-lg mb-8 disabled:opacity-50 disabled:cursor-not-allowed w-full max-w-xs"
                onClick={handleClick}
                disabled={isAnimating}
              >
                {isAnimating ? "Animating..." : "Animate the Box"}
              </button>
              <div className="relative h-40 w-full flex items-center justify-center overflow-hidden">
                <div
                  ref={boxRef}
                  id="red-box"
                  className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-700 rounded-xl shadow-xl border-2 border-red-200"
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

export default GsapFromTo;
