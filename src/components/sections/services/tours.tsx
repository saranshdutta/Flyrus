import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Credit } from "@/components/ui/credit";
import { Reveal } from "@/components/ui/reveal";
import { photos, type Photo } from "@/config/media";
import { site, type Offer } from "@/config/site";

/** Tours: a sticky introduction beside three pictures of different shapes. */
export function Tours() {
  const { title, text, action, packages } = site.services.tours;
  return (
    <section id="tours" className="bg-deep pb-20 md:pb-28">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h3 className="title-lg">{title}</h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
            {text}
          </p>
          <ButtonLink href={action.href} className="mt-8">
            {action.label}
          </ButtonLink>
        </Reveal>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-12 lg:col-span-8">
          <Package
            offer={packages.russia}
            photo={photos.resurrectionGate}
            shape="aspect-[16/9]"
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="sm:col-span-12"
          />
          <Package
            offer={packages.graduation}
            photo={photos.graduates}
            shape="aspect-[4/3]"
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 58vw, 100vw"
            className="sm:col-span-7"
          />
          <Package
            offer={packages.northernLights}
            photo={photos.auroraHouse}
            shape="aspect-[4/5]"
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 42vw, 100vw"
            className="sm:col-span-5"
          />
        </div>
      </div>
    </section>
  );
}

function Package({
  offer,
  photo,
  shape,
  sizes,
  className,
}: {
  offer: Offer;
  photo: Photo;
  shape: string;
  sizes: string;
  className: string;
}) {
  return (
    <Reveal className={className}>
      <article className="group">
        <div className={`relative overflow-hidden rounded-sm ${shape}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-1000 ease-glide group-hover:scale-[1.04]"
          />
          <Credit
            credit={photo.credit}
            className="absolute right-0 bottom-0 bg-ink/75 px-2 py-1"
          />
        </div>
        <h4 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] md:text-[1.75rem]">
          {offer.title}
        </h4>
        <p className="mt-2 max-w-lg leading-relaxed text-mist">{offer.text}</p>
        <p className="mt-2 font-medium">{site.priceNote}</p>
      </article>
    </Reveal>
  );
}
