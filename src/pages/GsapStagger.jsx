import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function splitTextToSpans(text) {
  return text.split("").map((char, i) => (
    <span key={i} className="hovereffect-letter">{char === " " ? '\u00A0' : char}</span>
  ));
}

const GsapStagger = () => {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.to(".stagger-box", {
      duration: 1,
      rotation: 360,
      opacity: 1,
      delay: 0.5,
      stagger: 0.1,
      ease: "sine.out"
    });
    gsap.fromTo(
      ".hovereffect-letter",
      { y: 40, opacity: 0, color: "#fff" },
      {
        y: 0,
        opacity: 1,
        color: "#fff",
        stagger: 0.04,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.2
      }
    );

    // Add mousemove animation for each letter
    const letters = textRef.current?.querySelectorAll('.hovereffect-letter');
    if (letters) {
      letters.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.fromTo(
            el,
            { y: -8, scale: 1.3, color: '#fff', textShadow: '0 2px 8px rgba(255,255,255,0.7)' },
            {
              y: 0,
              scale: 1,
              color: '#fff',
              textShadow: '0 2px 8px rgba(255,255,255,0.7)',
              duration: 0.35,
              ease: 'back.out(2)',
              clearProps: 'scale,y,textShadow,color'
            }
          );
        });
      });
    }

    // Animate boxes on click with stagger from clicked box
    const boxes = document.querySelectorAll('.stagger-box');
    boxes.forEach((box, index) => {
      box.addEventListener('click', () => {
        gsap.to('.stagger-box', {
          duration: 0.5,
          opacity: 0,
          y: -100,
          stagger: {
            from: index,
            amount: 1
          },
          ease: 'back.in',
          overwrite: 'auto',
          onComplete: () => {
            // Reset all boxes after animation
            gsap.fromTo('.stagger-box', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' }  );
          }
        });
      });
    });

    // Cleanup
    return () => {
      if (letters) {
        letters.forEach((el) => {
          el.replaceWith(el.cloneNode(true));
        });
      }
      if (boxes) {
        boxes.forEach((box) => {
          const newBox = box.cloneNode(true);
          box.parentNode.replaceChild(newBox, box);
        });
      }
    };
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
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-fuchsia-400 to-green-400 drop-shadow-lg tracking-tight text-center mb-8 select-none">
          GSAP Stagger
        </h1>
        <div className="w-full flex flex-col gap-6">
          <div className="group flex flex-col h-full p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-zinc-800 shadow-lg transition-all duration-200">
            <p className="text-zinc-400 text-sm mb-4 leading-snug">
              GSAP stagger is a feature that allows you to apply animations with a staggered delay to a group of elements. By using the stagger feature in GSAP, you can specify the amount of time to stagger the animations between each element, as well as customize the easing and duration of each individual animation. This enables you to create dynamic and visually appealing effects, such as staggered fades, rotations, movements, and more.
            </p>
            <p className="text-zinc-500 text-xs mb-4">
              Read more about the{' '}
              <a
                href="https://gsap.com/resources/getting-started/Staggers"
                target="_blank"
                rel="noreferrer noopener nofollow"
                className="underline text-blue-300 hover:text-blue-400"
              >
                Gsap Stagger
              </a>{' '}feature.
            </p>
            <div className="flex items-center justify-center gap-5 py-8">
              <div className="w-20 h-20 bg-indigo-200 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
              <div className="w-20 h-20 bg-indigo-300 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
              <div className="w-20 h-20 bg-indigo-400 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
              <div className="w-20 h-20 bg-indigo-500 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
              <div className="w-20 h-20 bg-indigo-600 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
              <div className="w-20 h-20 bg-indigo-700 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
              <div className="w-20 h-20 bg-indigo-800 rounded-lg stagger-box cursor-pointer transition-all duration-200 shadow-md hover:scale-105" />
            </div>
            <div className="flex items-center justify-center mt-10 text-2xl w-full text-center font-medium">
              <span className="text-white">{"{"}</span>
              <div className="Hovereffect" ref={textRef}>{splitTextToSpans("Click any box to see stagger")}</div>
              <span className="text-white">{"}"}</span>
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

export default GsapStagger;
