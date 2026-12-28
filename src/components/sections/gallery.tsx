import Image from "next/image";
import { Credit } from "@/components/ui/credit";
import { LoopVideo } from "@/components/ui/loop-video";
import { Reveal } from "@/components/ui/reveal";
import { clips, photos, type Clip, type Photo } from "@/config/media";
import { site } from "@/config/site";

interface Tile {
  caption: string;
  media: Photo | Clip;
  /** Grid placement: phone is 2 columns, desktop is 12 columns by 5 rows. */
  place: string;
  sizes: string;
  position?: string;
}

const { captions } = site.gallery;

const TALL = "aspect-[3/4] lg:aspect-auto";
const WIDE = "col-span-2 aspect-[16/10] lg:aspect-auto";

const tiles: Tile[] = [
  {
    caption: captions.redSquare,
    media: clips.redSquareWinter,
    place: `${TALL} lg:col-[1/5] lg:row-[1/3]`,
    sizes: "(min-width: 1024px) 32vw, 50vw",
  },
  {
    caption: captions.hermitage,
    media: photos.loggias,
    place: `${TALL} lg:col-[10/13] lg:row-[1/3]`,
    sizes: "(min-width: 1024px) 24vw, 50vw",
  },
  {
    caption: captions.winterPalace,
    media: photos.winterPalaceNight,
    place: `${WIDE} lg:col-[5/10] lg:row-1`,
    sizes: "(min-width: 1024px) 40vw, 100vw",
    position: "object-[50%_35%]",
  },
  {
    caption: captions.palaceBridge,
    media: photos.palaceBridge,
    place: `${WIDE} lg:col-[5/10] lg:row-2`,
    sizes: "(min-width: 1024px) 40vw, 100vw",
    position: "object-[50%_70%]",
  },
  {
    caption: captions.baikal,
    media: clips.baikalIce,
    place: `${WIDE} lg:col-[1/7] lg:row-[3/5]`,
    sizes: "(min-width: 1024px) 48vw, 100vw",
  },
  {
    caption: captions.stBasils,
    media: photos.stBasils,
    place: `${TALL} lg:col-[7/10] lg:row-[3/5]`,
    sizes: "(min-width: 1024px) 24vw, 50vw",
  },
  {
    caption: captions.siberia,
    media: photos.siberiaTrain,
    place: `${TALL} lg:col-[10/13] lg:row-[3/5]`,
    sizes: "(min-width: 1024px) 24vw, 50vw",
    position: "object-[50%_30%]",
  },
  {
    caption: captions.transSiberian,
    media: photos.transSiberian,
    place: `${WIDE} lg:col-[1/5] lg:row-5`,
    sizes: "(min-width: 1024px) 32vw, 100vw",
    position: "object-[50%_65%]",
  },
  {
    caption: captions.moscowEvening,
    media: clips.moscowWinterEvening,
    place: `${WIDE} lg:col-[5/9] lg:row-5`,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  {
    caption: captions.moscowSnow,
    media: photos.moscowWinterStreet,
    place: `${WIDE} lg:col-[9/13] lg:row-5`,
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
];

export function Gallery() {
  const { title, text } = site.gallery;
  return (
    <section id="gallery" className="bg-ink py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="title-xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
            {text}
          </p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-2 lg:mt-14 lg:auto-rows-[clamp(14rem,19vw,17.5rem)] lg:grid-cols-12 lg:gap-3">
          {tiles.map((tile) => (
            <GalleryTile key={tile.caption} {...tile} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function GalleryTile({ caption, media, place, sizes, position = "" }: Tile) {
  const clip = "poster" in media ? media : null;
  return (
    <li className={`group relative isolate overflow-hidden rounded-sm bg-deep ${place}`}>
      <div className="absolute inset-0 -z-10 transition-transform duration-1000 ease-glide group-hover:scale-[1.04]">
        <Image
          src={clip ? clip.poster : media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          className={`object-cover ${position}`}
        />
        {clip && <LoopVideo clip={clip} />}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-ink/0 px-4 pt-14 pb-3.5">
        <p className="leading-snug font-medium">{caption}</p>
        <Credit credit={media.credit} className="mt-0.5 block" />
      </div>
    </li>
  );
}
