import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { CabinWindow } from "@/components/ui/cabin-window";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";

const views = [photos.studentOne, photos.studentTwo, photos.studentThree];

/** Study: a row of aircraft windows, one for each step of the move. */
export function Study() {
  const { title, text, steps, action } = site.services.study;
  return (
    <section id="study" className="bg-ink py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-4 lg:pt-10">
          <h2 className="title-lg">{title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
            {text}
          </p>
          <ButtonLink href={action.href} className="mt-8">
            {action.label}
          </ButtonLink>
        </Reveal>

        <ol className="grid gap-8 sm:grid-cols-3 sm:gap-6 lg:col-span-8 lg:gap-8">
          {steps.map((step, index) => {
            const view = views[index % views.length];
            return (
              <li
                key={step.title}
                className="grid grid-cols-[7.5rem_1fr] items-center gap-6 sm:grid-cols-1 sm:content-start sm:gap-7"
              >
                <CabinWindow delay={0.15 + index * 0.18}>
                  <Image
                    src={view.src}
                    alt={view.alt}
                    fill
                    sizes="(min-width: 1024px) 18rem, (min-width: 640px) 30vw, 8rem"
                    className="object-cover"
                  />
                </CabinWindow>
                <div>
                  <h3 className="flex gap-3 font-display text-2xl leading-[1.05] font-bold tracking-[-0.02em]">
                    <span className="text-flame">{index + 1}</span>
                    {step.title}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-mist">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
