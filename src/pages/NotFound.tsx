import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Page } from "../components/Motion";

/** A baseball standing in for the "0" in 404: bobs and slowly spins (still when reduced motion is on). */
function Ball() {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className="mx-1 h-[0.8em] w-[0.8em] sm:mx-2"
      animate={{ y: [0, -22, 0], rotate: [0, 360] }}
      transition={{
        y: { duration: 1.3, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 7, repeat: Infinity, ease: "linear" },
      }}
      aria-hidden
    >
      <circle cx="50" cy="50" r="46" fill="#f2e9d6" stroke="#f2e9d6" strokeWidth="3" />
      {/* the two seams, with stitches */}
      <path d="M28 12 C 44 32, 44 68, 28 88" fill="none" stroke="#14a38f" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M72 12 C 56 32, 56 68, 72 88" fill="none" stroke="#14a38f" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M28 12 C 44 32, 44 68, 28 88 M72 12 C 56 32, 56 68, 72 88"
        fill="none"
        stroke="#14a38f"
        strokeWidth="9"
        strokeDasharray="1.5 7"
        opacity="0.55"
      />
    </motion.svg>
  );
}

export default function NotFound() {
  return (
    <Page>
      <div className="container-page flex min-h-[62dvh] flex-col items-center justify-center py-16 text-center">
        <div
          className="flex items-center font-display text-[7rem] font-extrabold leading-none tracking-[-0.035em] sm:text-[10rem]"
          role="img"
          aria-label="Error 404"
        >
          <span aria-hidden>4</span>
          <Ball />
          <span aria-hidden>4</span>
        </div>

        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-0.025em] sm:text-5xl">That one went foul.</h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          The page you swung at isn’t here. It may have moved, or the link might be a little off. It’s not a
          strikeout, just a foul ball. Let’s get you back in play.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">Back to home</Link>
          <Link to="/projects" className="btn btn-glass">See my projects</Link>
          <Link to="/contact" className="btn btn-glass">Get in touch</Link>
        </div>

        <p className="glass mt-12 text-balance rounded-3xl px-6 py-3 font-display text-base font-bold tabular-nums sm:text-xl">Count: 0&nbsp;balls, 2&nbsp;strikes, 1&nbsp;missing&nbsp;page.</p>
      </div>
    </Page>
  );
}
