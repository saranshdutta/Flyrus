import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";

/** Forex: text-led, with the banknotes running off the right edge. */
export function Forex() {
  const { title, text, options, note, action } = site.services.forex;
  return (
    <section
      id="forex"
      className="relative isolate overflow-hidden bg-deep py-20 md:py-32"
    >
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block">
        <Image
          src={photos.roubles.src}
          alt={photos.roubles.alt}
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#051554_0%,rgb(5_21_84/0.55)_45%,rgb(5_21_84/0.2)_100%)]"
        />
      </div>

      <div className="shell">
        <Reveal className="lg:max-w-[52%]">
          <h2 className="title-lg">{title}</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">
            {text}
          </p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-white/20">
            {options.map((option) => (
              <div key={option.title} className="sm:px-8 sm:first:pl-0">
                <dt className="font-display text-2xl leading-tight font-bold tracking-[-0.02em]">
                  {option.title}
                </dt>
                <dd className="mt-3 leading-relaxed text-mist">
                  {option.text}
                </dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={action.href} className="mt-10">
            {action.label}
          </ButtonLink>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-mist">
            {note}
          </p>
        </Reveal>
      </div>

      <div className="relative mt-12 aspect-[16/9] lg:hidden">
        <Image
          src={photos.roubles.src}
          alt={photos.roubles.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
