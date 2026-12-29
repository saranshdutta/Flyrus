import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Credit } from "@/components/ui/credit";
import { Reveal } from "@/components/ui/reveal";
import { Slider } from "@/components/ui/slider";
import { photos, type Photo } from "@/config/media";
import { site, type Offer } from "@/config/site";

/** Tours: large sliding cards, one per package. */
export function Tours() {
  const { title, text, packages } = site.services.tours;
  return (
    <section id="tours" className="overflow-hidden bg-deep pt-12 pb-20 md:pt-20 md:pb-28">
      <Reveal>
        <Slider
          label={title}
          header={
            <div>
              <h2 className="title-lg">{title}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
                {text}
              </p>
            </div>
          }
          slides={[
            {
              key: "russia",
              content: (
                <PackageCard
                  offer={packages.russia}
                  photo={photos.resurrectionGate}
                />
              ),
            },
            {
              key: "northern-lights",
              content: (
                <PackageCard
                  offer={packages.northernLights}
                  photo={photos.auroraHouse}
                  position="object-[50%_24%]"
                />
              ),
            },
            {
              key: "graduation",
              content: (
                <PackageCard
                  offer={packages.graduation}
                  photo={photos.graduates}
                  position="object-[50%_20%]"
                />
              ),
            },
          ]}
        />
      </Reveal>
    </section>
  );
}

function PackageCard({
  offer,
  photo,
  position = "object-center",
}: {
  offer: Offer;
  photo: Photo;
  position?: string;
}) {
  const { action } = site.services.tours;
  return (
    <article className="relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl bg-brand">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        draggable={false}
        sizes="(min-width: 1024px) 54rem, 86vw"
        className={`-z-20 object-cover ${position}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(3_11_46/0)_32%,rgb(3_11_46/0.68)_62%,rgb(3_11_46/0.95)_100%)]"
      />
      <Credit
        credit={photo.credit}
        className="absolute top-4 right-4 rounded-sm bg-ink/75 px-2 py-1"
      />
      <div className="p-6 sm:p-9">
        <h3 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.98] font-bold tracking-[-0.03em]">
          {offer.title}
        </h3>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-white/90">
          {offer.text}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={action.href} draggable={false}>
            {action.label}
          </ButtonLink>
          <span className="font-medium">{site.priceNote}</span>
        </div>
      </div>
    </article>
  );
}
