import { Link } from "react-router-dom";

const animations = [
  {
    title: "GSAP To",
    description:
      "The to() method is used to animate a single element from a starting state to an ending state.",
    path: "/gsapto",
  },
  {
    title: "GSAP From",
    description:
      "The from() method is used to animate a single element from an ending state to a starting state.",
    path: "/gsapfrom",
  },
  {
    title: "GSAP FromTo",
    description:
      "The fromTo() method is used to animate a single element from a starting state to an ending state and vice versa.",
    path: "/gsapfromto",
  },
  {
    title: "GSAP Timeline",
    description:
      "The timeline() method is used to create a timeline to manage multiple animations.",
    path: "/gsaptimeline",
  },
  {
    title: "GSAP Stagger",
    description:
      "The stagger() method is used to animate multiple elements with a stagger effect.",
    path: "/gsapstagger",
  },
  {
    title: "GSAP ScrollTrigger",
    description:
      "The ScrollTrigger plugin is used to trigger animations based on the scroll position.",
    path: "/gsapscrolltrigger",
  },
  {
    title: "GSAP Text",
    description: "Learn how to animate text with GSAP.",
    path: "/gsaptext",
  },
];

const Home = () => {
  return (
    <main className="min-h-screen max-w-full flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-blue-950 p-4">
  <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-fuchsia-400 to-green-400 drop-shadow-lg tracking-tight text-center mb-8 select-none">
          GSAP Animations
        </h1>
  <ol className="w-full grid grid-cols-1 gap-6">
          {animations.map((animation, index) => (
            <li
              key={index}
              className="group flex flex-col h-full p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-zinc-800 shadow-lg hover:scale-[1.025] hover:bg-white/10 transition-all duration-200 cursor-pointer"
            >
              <Link to={animation.path} className="flex flex-col h-full flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-lg font-bold text-zinc-200 opacity-60 group-hover:opacity-100 transition">{index + 1}.</span>
                  <span className="text-xl font-semibold text-blue-300 group-hover:text-blue-400 transition underline-offset-4 hover:underline">
                    {animation.title}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm mb-4 leading-snug flex-1">{animation.description}</p>
                <div className="flex justify-end">
                  <svg
                    className="w-7 h-7 text-blue-400 group-hover:text-blue-500 transition -rotate-90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </Link>
            </li>
          ))}
        </ol>
        <footer className="mt-12 text-zinc-600 text-xs text-center opacity-60 select-none">
          &copy; {new Date().getFullYear()} GSAP Animation Playground all rights reserved by Sumeet.
        </footer>
      </div>
    </main>
  );
};

export default Home;
