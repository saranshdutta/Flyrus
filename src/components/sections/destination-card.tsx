"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Credit } from "@/components/ui/credit";
import { LoopVideo } from "@/components/ui/loop-video";
import type { Clip, Photo } from "@/config/media";
import { CAN_HOVER, useMediaQuery } from "@/hooks/use-media-query";

interface DestinationCardProps {
  name: string;
  text: string;
  linkLabel: string;
  href: string;
  photo: Photo;
  clip: Clip;
  position?: string;
  clipPosition?: string;
}

/** Photo card. The clip plays on hover or focus, or when in view on touch. */
export function DestinationCard({
  name,
  text,
  linkLabel,
  href,
  photo,
  clip,
  position = "object-center",
  clipPosition = "object-center",
}: DestinationCardProps) {
  const canHover = useMediaQuery(CAN_HOVER);
  const [engaged, setEngaged] = useState(false);

  return (
    <a
      href={href}
      aria-label={`${linkLabel} ${name}`}
      onPointerEnter={() => setEngaged(true)}
      onPointerLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
      className="group relative isolate flex h-[min(115vw,34rem)] flex-col justify-end overflow-hidden rounded-sm bg-brand transition-[flex-grow] duration-700 ease-glide md:h-[26rem] lg:h-[min(78svh,44rem)] lg:min-w-0 lg:flex-1 lg:hover:flex-[1.55] lg:focus-visible:flex-[1.55]"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`-z-20 object-cover ${position}`}
      />
      {/* Sits under the clip: it credits the photo, not the video. */}
      <Credit
        credit={photo.credit}
        className="absolute -z-20 top-3 right-3 rounded-sm bg-ink/75 px-2 py-1"
      />
      <LoopVideo clip={clip} active={!canHover || engaged} className={`-z-20 ${clipPosition}`} />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(3_11_46/0)_35%,rgb(3_11_46/0.62)_66%,rgb(3_11_46/0.94)_100%)]"
      />
      <span className="flex items-end justify-between gap-6 p-6 lg:p-8">
        <span className="block lg:w-72">
          <span className="block font-display text-[clamp(2.25rem,3.4vw,3.25rem)] leading-[0.95] font-bold tracking-[-0.03em]">
            {name}
          </span>
          <span className="mt-3 block text-base leading-relaxed text-white/90">
            {text}
          </span>
        </span>
        <ArrowRight
          aria-hidden="true"
          size={28}
          className="mb-1 shrink-0 text-flame transition-transform duration-500 ease-glide group-hover:translate-x-1.5"
        />
      </span>
    </a>
  );
}
