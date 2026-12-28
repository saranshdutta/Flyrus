import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";

/** Study: a wide picture with the three steps in order underneath. */
export function Study() {
  const { title, text, steps, action } = site.services.study;
  return (
    <section id="study" className="bg-ink py-20 md:py-28">
      <div className="shell">
        <div className="lg:grid lg:grid-cols-12 lg:items-end">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/9] lg:col-span-8 lg:col-start-5 lg:row-start-1">
            <Image
              src={photos.medicalStudents.src}
              alt={photos.medicalStudents.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover object-[50%_25%]"
            />
          </Reveal>
          <Reveal
            delay={0.1}
            className="relative z-10 -mt-14 mr-6 rounded-sm bg-brand p-6 sm:mr-20 sm:p-10 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:mr-0 lg:mb-14"
          >
            <h3 className="title-lg">{title}</h3>
            <p className="mt-5 text-lg leading-relaxed text-mist">{text}</p>
            <ButtonLink href={action.href} className="mt-8">
              {action.label}
            </ButtonLink>
          </Reveal>
        </div>

        <ol className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.08} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-[0.8] font-bold text-flame"
                >
                  {index + 1}
                </span>
                <div>
                  <h4 className="font-display text-2xl leading-tight font-bold tracking-[-0.02em]">
                    {step.title}
                  </h4>
                  <p className="mt-2 leading-relaxed text-mist">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
