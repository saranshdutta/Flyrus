"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { site } from "@/config/site";
import { MOTION_OK, useMediaQuery } from "@/hooks/use-media-query";

interface SliderProps {
  label: string;
  /** Text beside the arrows */
  header: ReactNode;
  slides: { key: string; content: ReactNode }[];
}

const DRAG_START = 6; // pixels before a press counts as a drag
const DRAG_TURN = 60; // pixels needed to move to the next card

/**
 * Sliding cards. Built on native scrolling, so swipe, trackpad and keyboard
 * work by themselves; arrows, mouse drag and clicking a side card are added.
 */
export function Slider({ label, header, slides }: SliderProps) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; from: number } | null>(null);
  const dragged = useRef(false);
  const [index, setIndex] = useState(0);
  const motionOk = useMediaQuery(MOTION_OK);
  const last = slides.length - 1;

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  const goTo = (target: number) => {
    const list = cards();
    const card = list[Math.min(Math.max(target, 0), last)];
    track.current?.scrollTo({
      left: card.offsetLeft - list[0].offsetLeft,
      behavior: motionOk ? "smooth" : "auto",
    });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    if (el.scrollLeft >= end - 4) return setIndex(last);
    const list = cards();
    const distance = list.map((card) =>
      Math.abs(card.offsetLeft - list[0].offsetLeft - el.scrollLeft),
    );
    setIndex(distance.indexOf(Math.min(...distance)));
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      x: event.clientX,
      left: event.currentTarget.scrollLeft,
      from: index,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    const el = event.currentTarget;
    const moved = event.clientX - drag.current.x;
    if (!dragged.current) {
      if (Math.abs(moved) < DRAG_START) return;
      dragged.current = true;
      el.setPointerCapture(event.pointerId);
      el.style.scrollSnapType = "none";
    }
    el.scrollLeft = drag.current.left - moved;
  };

  const onPointerUp = (event: PointerEvent<HTMLUListElement>) => {
    const start = drag.current;
    drag.current = null;
    if (!start || !dragged.current) return;
    const el = event.currentTarget;
    const moved = event.clientX - start.x;
    const turn = moved < -DRAG_TURN ? 1 : moved > DRAG_TURN ? -1 : 0;
    goTo(start.from + turn);
    // Turn snapping back on once the card has settled, or it would jump.
    window.setTimeout(() => {
      if (!drag.current) el.style.scrollSnapType = "";
    }, 700);
  };

  // A drag must not press the button it happens to end on.
  const onClickCapture = (event: MouseEvent) => {
    if (!dragged.current) return;
    event.preventDefault();
    event.stopPropagation();
    dragged.current = false;
  };

  const arrow =
    "grid size-13 cursor-pointer place-items-center rounded-full border border-white/45 transition-colors duration-300 hover:border-flame hover:bg-flame hover:text-ink disabled:cursor-default disabled:border-white/20 disabled:bg-transparent disabled:text-white/35";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        {header}
        <div className="flex gap-3">
          <button
            type="button"
            className={arrow}
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            aria-label={site.labels.previousCard}
          >
            <ArrowLeft aria-hidden="true" size={22} />
          </button>
          <button
            type="button"
            className={arrow}
            onClick={() => goTo(index + 1)}
            disabled={index === last}
            aria-label={site.labels.nextCard}
          >
            <ArrowRight aria-hidden="true" size={22} />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="slider-track mt-10 cursor-grab select-none active:cursor-grabbing lg:mt-12"
      >
        {slides.map((slide, position) => (
          <li
            key={slide.key}
            data-active={position === index}
            onClick={position === index ? undefined : () => goTo(position)}
            className="slider-card"
          >
            {slide.content}
          </li>
        ))}
      </ul>

      <div className="shell mt-8" aria-hidden="true">
        <div className="h-0.5 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full bg-flame transition-transform duration-500 ease-glide"
            style={{
              width: `${100 / slides.length}%`,
              transform: `translateX(${index * 100}%)`,
            }}
          />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {index + 1} / {slides.length}
      </p>
    </div>
  );
}
