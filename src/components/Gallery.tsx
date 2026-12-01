import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Photo {
  src: string;
  alt: string;
  /** CSS object-position, so the crop keeps faces in frame. */
  pos: string;
  /** Message on the photo's glass label. "♥" is drawn as a heart icon. */
  caption: string;
}

function Heart() {
  return (
    <svg viewBox="0 0 24 24" className="ml-0.5 inline-block h-[0.95em] w-[0.95em] align-[-0.12em] text-teal" role="img" aria-label="heart">
      <path
        fill="currentColor"
        stroke="#1e2123"
        strokeWidth="1.6"
        strokeLinejoin="round"
        d="M12 20.5S3.5 15.4 3.5 9.2A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8.5 1.9c0 6.2-8.5 11.3-8.5 11.3z"
      />
    </svg>
  );
}

function Caption({ text }: { text: string }) {
  return (
    <>
      {text.split("♥").map((part, i, arr) => (
        <span key={i}>
          {part}
          {i < arr.length - 1 && <Heart />}
        </span>
      ))}
    </>
  );
}

const plain = (caption: string) => caption.replace(/♥/g, "heart");

// Order matters: [0] is the large featured photo, [1-4] sit beside it, and [5-8] form two rows below,
// where each photo keeps roughly its own shape so the wide group shots aren't cropped into.
const photos: Photo[] = [
  { src: "/images/proposal.webp", alt: "Jacob proposing on one knee at a mountain overlook", pos: "50% 62%", caption: "A day to remember 8/2/2026" },
  { src: "/images/dog_kiss.webp", alt: "Kissing a small dog held between them in front of a turquoise lake", pos: "50% 40%", caption: "Our little Millie" },
  { src: "/images/family.webp", alt: "Posing with family in formal wear at sunset", pos: "50% 35%", caption: "Family ♥" },
  { src: "/images/table_group.webp", alt: "Seven friends in formal wear posing around a dinner table", pos: "50% 35%", caption: "Great friends, great times" },
  { src: "/images/nationals_game.webp", alt: "Posing together in the stands at a baseball game at night", pos: "50% 58%", caption: "Baseball stadium touring" },
  { src: "/images/street_trio.webp", alt: "Three friends posing together on a city sidewalk", pos: "50% 45%", caption: "Teammate turned MLB pitcher: Troy Melton" },
  { src: "/images/me_and_jax.webp", alt: "Two baseball players embracing in the outfield", pos: "55% 50%", caption: "Loggers for Life" },
  { src: "/images/golf_selfie.webp", alt: "Four friends in a selfie on a golf course by the water", pos: "45% 60%", caption: "Golf with Friends" },
  { src: "/images/hike_group.webp", alt: "Seven friends in a group selfie on a mountain hike", pos: "50% 70%", caption: "Hike with Marmots" },
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const lastTile = useRef<HTMLButtonElement | null>(null);
  // Where the opened photo grows from, and which way the last Previous / Next went (0 on opening).
  const origin = useRef<DOMRect | null>(null);
  const [direction, setDirection] = useState(0);

  const close = useCallback(() => {
    setOpen(null);
    lastTile.current?.focus();
  }, []);
  const step = useCallback((d: number) => {
    setDirection(d);
    setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));
  }, []);

  const tile = (i: number, className: string) => (
    <Tile
      key={photos[i].src}
      photo={photos[i]}
      featured={i === 0}
      className={className}
      onOpen={(el) => {
        lastTile.current = el;
        origin.current = el.getBoundingClientRect();
        setDirection(0);
        setOpen(i);
      }}
    />
  );

  return (
    <>
      <div className="gallery space-y-3 sm:space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {tile(0, "col-span-2 row-span-2 aspect-[4/5] md:aspect-auto")}
          {[1, 2, 3, 4].map((i) => tile(i, "aspect-[4/5]"))}
        </div>
        {/* Bottom rows: each pair shares a height and keeps its shape. */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            {tile(5, "aspect-[4/5] sm:aspect-[3/4] sm:flex-[0.75_1_0%]")}
            {tile(6, "aspect-[3/2] sm:aspect-auto sm:flex-[1.5_1_0%] sm:self-stretch")}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            {tile(7, "aspect-[4/3] sm:flex-1")}
            {tile(8, "aspect-[4/3] sm:flex-1")}
          </div>
        </div>
      </div>

      {open !== null && <Lightbox index={open} direction={direction} origin={origin.current} onClose={close} onStep={step} />}
    </>
  );
}

function Tile({
  photo: p,
  featured,
  className,
  onOpen,
}: {
  photo: Photo;
  featured: boolean;
  className: string;
  onOpen: (el: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Open photo: ${plain(p.caption)}. ${p.alt}`}
      onClick={(e) => onOpen(e.currentTarget)}
      className={`photo group relative block min-w-0 overflow-hidden rounded-2xl bg-paper shadow-photo sm:rounded-3xl ${className}`}
    >
      <img
        src={p.src}
        alt=""
        loading="lazy"
        draggable={false}
        style={{ objectPosition: p.pos }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:!transform-none motion-reduce:transition-none"
      />
      <span
        className={`glass glass-strong absolute bottom-2 left-2 max-w-[calc(100%-1rem)] text-left font-semibold leading-snug text-ink sm:bottom-3 sm:left-3 sm:max-w-[calc(100%-1.5rem)] ${
          featured
            ? "rounded-2xl px-4 py-2.5 font-display text-base sm:px-5 sm:py-3 sm:text-xl"
            : "rounded-xl px-2.5 py-1.5 text-xs sm:px-3.5 sm:py-2 sm:text-sm"
        }`}
      >
        <Caption text={p.caption} />
      </span>
    </button>
  );
}

function Lightbox({
  index,
  direction,
  origin,
  onClose,
  onStep,
}: {
  index: number;
  direction: number;
  origin: DOMRect | null;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const photo = photos[index];

  // On opening, the photo grows out of the thumbnail that was pressed. This animates a wrapper with the
  // browser's own animation API, so it never competes with the swipe and slide animations on the image.
  const reduce = useReducedMotion();
  const growRef = useRef<HTMLDivElement>(null);
  const grown = useRef(false);
  const grow = useCallback(() => {
    const box = growRef.current;
    if (!box || grown.current) return;
    grown.current = true;
    if (reduce || !origin || !box.animate) return;
    const to = box.getBoundingClientRect();
    if (!to.width || !to.height) return;
    const dx = origin.left + origin.width / 2 - (to.left + to.width / 2);
    const dy = origin.top + origin.height / 2 - (to.top + to.height / 2);
    const scale = Math.min(1, Math.max(origin.width / to.width, origin.height / to.height));
    box.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.3 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [origin, reduce]);

  // Fade out ourselves, then unmount. (An AnimatePresence exit animation here could fail to finish,
  // leaving an invisible full-screen overlay and a locked page.)
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    timer.current = window.setTimeout(onClose, 180);
  }, [onClose]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
      else if (e.key === "ArrowLeft") onStep(-1);
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "Tab") {
        // Keep keyboard focus inside the viewer while it is open.
        const buttons = Array.from(dialogRef.current?.querySelectorAll("button") ?? []).filter((b) => b.offsetParent !== null);
        if (buttons.length === 0) return;
        e.preventDefault();
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [requestClose, onStep]);

  // Positioned by this wrapper so the button's own hover lift doesn't fight the centering.
  // On phones the two sit in the bottom corners; on wider screens, at the sides.
  const navSlot = "absolute bottom-4 z-10 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2";
  const round = "btn btn-glass !h-12 !w-12 !px-0";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-4 bg-ground/80 p-4 pb-20 backdrop-blur-2xl sm:pb-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ duration: 0.18 }}
      onClick={requestClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close photo viewer"
        onClick={requestClose}
        className={`${round} !absolute right-3 top-3 z-10`}
      >
        <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <span className={`${navSlot} left-3`}>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation();
            onStep(-1);
          }}
          className={round}
        >
          <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
      </span>
      <span className={`${navSlot} right-3`}>
        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation();
            onStep(1);
          }}
          className={round}
        >
          <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </span>

      {/* Drag/swipe left or right to change photos on touch devices. */}
      <div ref={growRef} className="flex max-w-full justify-center">
      <motion.img
        key={photo.src}
        onLoad={grow}
        src={photo.src}
        alt={photo.alt}
        draggable={false}
        onClick={(e) => e.stopPropagation()}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) onStep(1);
          else if (info.offset.x > 60) onStep(-1);
        }}
        // Next slides in from the right, Previous from the left. On opening, the grow above does the work.
        initial={direction === 0 ? false : { opacity: 0, x: direction * 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="max-h-[72dvh] max-w-full touch-pan-y select-none rounded-3xl object-contain shadow-viewer sm:max-w-[calc(100%-8rem)]"
      />
      </div>

      <p
        className="glass glass-strong pointer-events-none rounded-2xl px-5 py-2.5 text-center font-display text-lg font-semibold sm:text-xl"
        aria-live="polite"
      >
        <Caption text={photo.caption} />
        <span className="ml-3 font-sans text-sm font-medium tabular-nums text-muted">
          {index + 1} / {photos.length}
        </span>
      </p>
    </motion.div>
  );
}
