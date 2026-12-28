import { Reveal } from "@/components/ui/reveal";
import { clips, photos } from "@/config/media";
import { site } from "@/config/site";
import { DestinationCard } from "./destination-card";

export function Destinations() {
  const { title, text, linkLabel, cities } = site.destinations;
  const shared = { linkLabel, href: "#contact" };
  return (
    <section id="destinations" className="bg-ink py-20 md:py-28">
      <div className="shell">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className="title-xl max-w-[11ch]">{title}</h2>
          <p className="max-w-md text-lg leading-relaxed text-mist">{text}</p>
        </Reveal>
        <Reveal className="mt-10 flex flex-col gap-3 lg:mt-14 lg:flex-row">
          <DestinationCard
            {...cities.moscow}
            {...shared}
            photo={photos.moscow}
            clip={clips.moscowKremlin}
            position="object-[68%_40%]"
          />
          <DestinationCard
            {...cities.petersburg}
            {...shared}
            photo={photos.petersburg}
            clip={clips.petersburgNeva}
          />
          <DestinationCard
            {...cities.murmansk}
            {...shared}
            photo={photos.murmansk}
            clip={clips.murmanskLake}
            position="object-[50%_30%]"
            clipPosition="object-[80%_50%]"
          />
        </Reveal>
      </div>
    </section>
  );
}
