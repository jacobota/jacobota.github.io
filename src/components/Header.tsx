import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, type Variants } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/resume", label: "Resume" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

// The panel unfolds from the corner under the Menu button, and the pages slide in one after another.
const panel: Variants = {
  closed: { opacity: 0, y: -10, scale: 0.94, transition: { duration: 0.18, ease: "easeIn" }, transitionEnd: { visibility: "hidden" } },
  open: { opacity: 1, y: 0, scale: 1, visibility: "visible", transition: { duration: 0.35, ease: EASE, staggerChildren: 0.05, delayChildren: 0.05 } },
};
const row: Variants = {
  closed: { opacity: 0, x: 12 },
  open: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } },
};

const barSpring = { type: "spring", stiffness: 420, damping: 30 } as const;
// The teal highlight's glide between menu items.
const pillSpring = { type: "spring", stiffness: 380, damping: 32 } as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const current = pathname.replace(/\/+$/, "") || "/";

  // Which item the cursor (or keyboard focus) is on. The highlight glides to it, and rests on the
  // current page when nothing is hovered.
  const [hovered, setHovered] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Smart header: hides while you scroll down to read and returns when you scroll up.
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const anchor = useRef(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    if (y < 80) {
      setHidden(false);
      anchor.current = y;
      return;
    }
    const dy = y - anchor.current;
    if (Math.abs(dy) > 6) {
      setHidden(dy > 0); // down hides, up shows; tiny moves are ignored so it doesn't flicker
      anchor.current = y;
    }
  });

  const close = useCallback(() => {
    setOpen(false);
    setHovered(null);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => close(), [pathname, close]);

  // While open: Escape closes (and returns focus to the button), and so does pressing anywhere outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  // Arrow keys move between the pages in the menu.
  function onArrows(e: ReactKeyboardEvent) {
    if (!open || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    const items = Array.from(listRef.current?.querySelectorAll("a") ?? []);
    if (items.length === 0) return;
    e.preventDefault();
    const at = items.indexOf(document.activeElement as HTMLAnchorElement);
    const down = e.key === "ArrowDown";
    const next = at === -1 ? (down ? 0 : items.length - 1) : (at + (down ? 1 : -1) + items.length) % items.length;
    items[next].focus();
  }

  // Never hide while the menu is open, or for visitors who prefer reduced motion.
  const shouldHide = open || reduce ? false : hidden;

  return (
    <motion.header
      animate={{ y: shouldHide ? "-110%" : 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      onFocusCapture={() => setHidden(false)} // keyboard users always see where focus is
      className="sticky top-0 z-50 pt-3"
    >
      <div className="container-page">
        <div className="relative flex h-16 items-center justify-between pl-5 pr-2">
          {/* The bar's glass is its own layer, not a parent of the dropdown: a blurred parent would stop
              the dropdown from blurring the page behind it. */}
          <div aria-hidden className="glass-dark absolute inset-0 -z-10 rounded-full" />

          <Link to="/" className="rounded-full font-display text-xl font-extrabold tracking-tight">
            Jacob Ota
          </Link>

          <div
            ref={rootRef}
            className="relative"
            onKeyDown={onArrows}
            onBlur={(e) => {
              // Tabbing out of the menu closes it.
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close();
            }}
          >
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => (open ? close() : setOpen(true))}
              className="btn btn-glass gap-3 !px-5"
            >
              {open ? "Close" : "Menu"}
              {/* two bars that cross into an X */}
              <span aria-hidden className="relative block h-3 w-[18px]">
                <motion.span
                  className="absolute left-0 top-[5px] block h-0.5 w-full rounded-full bg-ink"
                  initial={false}
                  animate={open ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }}
                  transition={barSpring}
                />
                <motion.span
                  className="absolute left-0 top-[5px] block h-0.5 w-full rounded-full bg-ink"
                  initial={false}
                  animate={open ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }}
                  transition={barSpring}
                />
              </span>
            </button>

            {/* The dropdown. Always mounted; closed, it is hidden (out of the tab order and unclickable). An
                exit animation that unmounts it could stall after choosing a page and leave the panel behind. */}
            <motion.nav
              id="site-menu"
              aria-label="Main"
              variants={panel}
              initial={false}
              animate={open ? "open" : "closed"}
              style={{ transformOrigin: "top right", pointerEvents: open ? "auto" : "none" }}
              className="glass glass-strong absolute -right-2 top-[calc(100%+1.1rem)] w-[min(20rem,calc(100vw-2.5rem))] rounded-[1.75rem] p-2"
            >
              <ul ref={listRef} onMouseLeave={() => setHovered(null)}>
                {links.map((l) => {
                  const isCurrent = current === l.to;
                  const lit = hovered ? hovered === l.to : isCurrent;
                  return (
                    <motion.li key={l.to} variants={row}>
                      <NavLink
                        to={l.to}
                        end
                        onClick={close} // also covers choosing the page you're already on
                        onMouseEnter={() => setHovered(l.to)}
                        onFocus={() => setHovered(l.to)}
                        onBlur={() => setHovered(null)}
                        className="group relative isolate flex min-h-[3.5rem] items-center justify-between rounded-[1.25rem] px-5"
                      >
                        {lit && (
                          <motion.span
                            aria-hidden
                            layoutId="menu-pill"
                            className="absolute inset-0 -z-10 rounded-[1.25rem] border border-white/60 bg-teal/80 shadow-highlight"
                            transition={pillSpring}
                          />
                        )}
                        <span
                          className={`font-display text-2xl tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:!transform-none ${
                            isCurrent ? "font-extrabold" : "font-semibold"
                          }`}
                        >
                          {l.label}
                        </span>
                        {isCurrent && <span aria-hidden className="h-2 w-2 rounded-full bg-ink" />}
                      </NavLink>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
