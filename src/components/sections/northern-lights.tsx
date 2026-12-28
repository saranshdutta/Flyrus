import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";

export function NorthernLights() {
  const { title, text, note, action } = site.northernLights;
  return (
    <section
      id="northern-lights"
      className="relative isolate flex min-h-[max(100svh,44rem)] items-end overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 -z-20">
        <Parallax>
          <Image
            src={photos.auroraWide.src}
            alt={photos.auroraWide.alt}
            fill
            sizes="(max-aspect-ratio: 1/1) 160vh, 100vw"
            className="object-cover object-[41%_35%] md:object-[50%_35%]"
          />
        </Parallax>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#030b2e_0%,rgb(3_11_46/0)_18%,rgb(3_11_46/0)_38%,rgb(3_11_46/0.86)_72%,#051554_100%)] md:bg-[linear-gradient(180deg,#030b2e_0%,rgb(3_11_46/0)_20%,rgb(3_11_46/0)_55%,#051554_100%)]"
      />
      <div className="shell pt-40 pb-16 md:pb-24">
        <Reveal className="max-w-2xl">
          <h2 className="title-xl">{title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-white/90">{text}</p>
          <p className="mt-3 text-base leading-relaxed text-mist">{note}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={action.href}>{action.label}</ButtonLink>
            <span className="text-mist">{site.priceNote}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
