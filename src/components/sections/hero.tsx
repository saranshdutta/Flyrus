import Image from "next/image";
import { AnimatedLogo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { heroVideo } from "@/config/media";
import { site } from "@/config/site";
import { HeroVideo } from "./hero-video";

export function Hero() {
  const { title, text, primary, secondary } = site.hero;
  return (
    <section
      id="home"
      // Equal rows above and below keep the logo in the exact centre. On very
      // short screens both rows grow together, so it stays centred there too.
      className="relative isolate grid min-h-svh grid-rows-[1fr_auto_1fr] overflow-hidden"
    >
      <Image
        src={heroVideo.poster}
        alt=""
        fill
        sizes="100vw"
        quality={60}
        preload
        fetchPriority="high"
        className="-z-20 object-cover"
      />
      <HeroVideo />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(3_11_46/0.7)_0%,rgb(5_21_84/0.58)_30%,rgb(4_16_66/0.7)_58%,rgb(3_11_46/0.86)_80%,#030b2e_100%)]"
      />

      <AnimatedLogo className="row-start-2 h-auto w-[80vw] justify-self-center md:w-[58vw] lg:w-[45vw]" />

      <div className="shell row-start-3 flex flex-col items-center pt-[clamp(1rem,3.2svh,2.5rem)] pb-[clamp(1.25rem,4svh,3rem)] text-center">
        <div className="hero-copy">
          <h1 className="text-[clamp(1.875rem,3.6vw,3.25rem)]">{title}</h1>
          <p className="mx-auto mt-[clamp(0.5rem,1.4svh,1rem)] max-w-[46rem] text-base leading-relaxed text-white/90 md:text-lg">
            {text}
          </p>
        </div>
        {/* Side by side on short phones, so the hero still fits one screen. */}
        <div className="hero-actions mt-[clamp(1rem,2.8svh,2rem)] flex w-full flex-col justify-center gap-3 short-phone:flex-row short-phone:gap-2 sm:w-auto sm:flex-row">
          <ButtonLink
            href={primary.href}
            className="short-phone:flex-auto short-phone:px-2 short-phone:text-[0.9375rem]"
          >
            {primary.label}
          </ButtonLink>
          <ButtonLink
            href={secondary.href}
            variant="outline"
            className="short-phone:flex-auto short-phone:px-2 short-phone:text-[0.9375rem]"
          >
            {secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
