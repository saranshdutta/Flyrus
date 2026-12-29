import Image from "next/image";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";
import { BoardingPass } from "./boarding-pass";

/** Flights: two boarding passes held up in front of the airport window. */
export function Flights() {
  const { title, text, routes } = site.services.flights;
  return (
    <section id="flights" className="overflow-hidden bg-ink pt-20 pb-20 md:pt-28 md:pb-28">
      <Reveal className="shell flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <h2 className="title-lg">{title}</h2>
        <p className="max-w-md text-lg leading-relaxed text-mist">{text}</p>
      </Reveal>

      <div className="relative mt-10 h-[19rem] overflow-hidden sm:h-[26rem] lg:mt-14 xl:h-[35rem]">
        <Parallax>
          <Image
            src={photos.airport.src}
            alt={photos.airport.alt}
            fill
            sizes="(max-width: 640px) 160vw, 100vw"
            className="object-cover object-[34%_30%] sm:object-[50%_30%]"
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,#030b2e_0%,rgb(3_11_46/0.1)_22%,rgb(3_11_46/0.1)_55%,#030b2e_100%)]"
        />
      </div>

      <div className="shell relative -mt-28 grid gap-8 sm:-mt-40 xl:-mt-64 xl:grid-cols-2 xl:gap-10">
        {routes.map((route, index) => (
          <Reveal
            key={route.title}
            delay={index * 0.12}
            className={
              index % 2
                ? "w-full max-w-[42rem] justify-self-end"
                : "w-full max-w-[42rem]"
            }
          >
            <div className={index % 2 ? "xl:mt-16 xl:rotate-1" : "xl:-rotate-2"}>
              <BoardingPass route={route} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
