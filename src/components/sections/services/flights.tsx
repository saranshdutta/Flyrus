import { ArrowLeftRight, Plane } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";

const icons = [Plane, ArrowLeftRight];

/** Flights: laid out as a boarding pass resting on the airport picture. */
export function Flights() {
  const { title, text, routes, stubLabel, action } = site.services.flights;
  return (
    <section id="flights" className="bg-ink py-20 md:py-28">
      <div className="shell lg:grid lg:grid-cols-12 lg:items-center">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-sm lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:aspect-[4/5]">
          <Image
            src={photos.airport.src}
            alt={photos.airport.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[50%_38%]"
          />
        </Reveal>

        <div className="relative z-10 lg:col-span-8 lg:col-start-5 lg:row-start-1">
          <Reveal className="mt-10 lg:mt-0 lg:pl-36">
            <h3 className="title-lg">{title}</h3>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">
              {text}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 lg:mt-12">
            <div className="ticket grid rounded-sm bg-brand md:grid-cols-[68%_32%]">
              <dl className="grid divide-y divide-white/15 px-6 md:px-9">
                {routes.map((route, index) => {
                  const Icon = icons[index % icons.length];
                  return (
                    <div key={route.title} className="flex gap-5 py-7">
                      <Icon
                        aria-hidden="true"
                        size={26}
                        className="mt-1 shrink-0 text-flame"
                      />
                      <div>
                        <dt className="font-display text-2xl leading-tight font-bold tracking-[-0.02em]">
                          {route.title}
                        </dt>
                        <dd className="mt-1.5 leading-relaxed text-mist">
                          {route.text}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              <div className="flex flex-col justify-between gap-6 border-t-2 border-dashed border-white/30 p-6 md:border-t-0 md:border-l-2 md:p-8">
                <p>
                  <span className="block text-mist">{stubLabel}</span>
                  <span className="mt-1 block font-display text-2xl leading-tight font-bold tracking-[-0.02em]">
                    {site.priceNote}
                  </span>
                </p>
                <ButtonLink href={action.href} className="w-full px-4">
                  {action.label}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
