import {
  createContext,
  type CSSProperties,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/** Page-level enter/exit transition. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ----------------------------------------------------------------------------------------------
   Scroll reveal: each block appears once, as soon as any of it is on screen, and then stays.

   Blocks that come into view in the same moment (e.g. a heading and the first paragraph when a section
   arrives) cascade one after another, top to bottom. Once revealed, a block is no longer watched.
   The trigger area is the whole screen on purpose: if any strip of the screen were left out, a block
   resting there (at the very bottom of a page, say) could never appear.
   Only opacity and transform are animated, so there is no layout shift.
---------------------------------------------------------------------------------------------- */

type RevealState = "below" | "visible";

const EASE = [0.22, 1, 0.36, 1] as const; // soft ease-out

// Tuning knobs --------------------------------------------------------------------------------
const SLIDE = 24; // px each block travels up as it appears
const DURATION = 0.6; // seconds for the entrance
const BASE_DELAY = 0; // pause before a block (or the first of a cascade) starts moving: none, it starts right away
const STEP = 0.08; // gap between blocks in a cascade
const MAX_CASCADE = 0.4; // no block waits longer than this, however many arrive together
// ---------------------------------------------------------------------------------------------

/** Per-element variants. `custom` is the delay in seconds before the entrance starts. */
export const itemVariants: Variants = {
  below: { opacity: 0, y: SLIDE },
  visible: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE, delay } }),
};

type Tag = "div" | "section" | "ul" | "ol" | "li";
type Reveals = (delay: number) => void;
interface Group {
  register: (el: Element, reveal: Reveals) => () => void;
}

const GroupContext = createContext<Group | null>(null);

/** One shared observer per group; works out the cascade order for items that arrive together. */
function useGroup(step: number, delay: number): Group {
  const items = useRef(new Map<Element, Reveals>());
  const observer = useRef<IntersectionObserver | null>(null);
  const config = useRef({ step, delay });
  config.current = { step, delay };

  const group = useMemo<Group>(
    () => ({
      register(el, reveal) {
        if (!observer.current) {
          observer.current = new IntersectionObserver((entries) => {
            const { step: s, delay: d } = config.current;
            entries
              .filter((e) => e.isIntersecting)
              .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
              .forEach((e, i) => {
                items.current.get(e.target)?.(d + Math.min(i * s, MAX_CASCADE));
                items.current.delete(e.target);
                observer.current?.unobserve(e.target);
              });
          });
        }
        items.current.set(el, reveal);
        observer.current.observe(el);
        return () => {
          observer.current?.unobserve(el);
          items.current.delete(el);
        };
      },
    }),
    [],
  );

  useEffect(
    () => () => {
      observer.current?.disconnect();
      observer.current = null;
    },
    [],
  );

  return group;
}

/**
 * A group of blocks that reveal in a cascade as they scroll into view. Wrap the blocks in StaggerItem;
 * they don't need to be direct children.
 */
export function Stagger({
  children,
  className,
  as = "div",
  step = STEP,
  delay = BASE_DELAY,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  step?: number;
  delay?: number;
}) {
  const group = useGroup(step, delay);
  const Wrapper = as;
  return (
    <GroupContext.Provider value={group}>
      <Wrapper className={className}>{children}</Wrapper>
    </GroupContext.Provider>
  );
}

/** One block in a Stagger: fades and slides up the first time it is seen. Use `as="li"` in lists. */
export function StaggerItem({
  children,
  className,
  as = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  style?: CSSProperties;
}) {
  const group = useContext(GroupContext);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [view, setView] = useState<{ state: RevealState; delay: number }>({ state: "below", delay: 0 });
  const animated = !!group && !reduce; // no group or reduced motion: just show it

  useEffect(() => {
    const el = ref.current;
    if (!el || !group || reduce) return;
    return group.register(el, (delay) => setView({ state: "visible", delay }));
  }, [group, reduce]);

  const Item = motion[as] as typeof motion.div;
  return (
    <Item
      ref={ref as RefObject<HTMLDivElement>}
      className={className}
      style={style}
      variants={itemVariants}
      custom={view.delay}
      initial={animated ? "below" : false}
      animate={animated ? view.state : "visible"}
    >
      {children}
    </Item>
  );
}

/** A single block revealed on its own (not part of a cascade). */
export function Reveal({
  children,
  delay = BASE_DELAY,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <Stagger delay={delay} className={className}>
      <StaggerItem>{children}</StaggerItem>
    </Stagger>
  );
}

// The accent bar under a section heading draws itself left to right when the heading is revealed. It
// follows the reveal state of the StaggerItem it sits in (variant propagation); outside one, it just shows.
const barVariants: Variants = {
  below: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: EASE, delay: 0.2 } },
};

export function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-8 sm:mb-10">
      <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl">{title}</h2>
      <motion.span
        aria-hidden
        variants={barVariants}
        style={{ originX: 0 }}
        className="mt-4 block h-1.5 w-16 rounded-full bg-teal"
      />
    </div>
  );
}
