import { Info } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { photos } from "@/config/media";
import { site } from "@/config/site";

/** Careers: full-width skyline with the guidance-only notice in plain sight. */
export function Careers() {
  const { title, text, note, action } = site.services.careers;
  return (
    <section
      id="careers"
      className="relative isolate flex min-h-[40rem] items-center overflow-hidden bg-ink md:min-h-[46rem]"
    >
      <div className="absolute inset-0 -z-20">
        <Parallax>
          <Image
            src={photos.moscowCity.src}
            alt={photos.moscowCity.alt}
            fill
            sizes="100vw"
            className="object-cover object-[72%_50%]"
          />
        </Parallax>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#030b2e_0%,rgb(3_11_46/0.55)_22%,rgb(3_11_46/0.72)_70%,#030b2e_100%)] lg:bg-[linear-gradient(180deg,#030b2e_0%,rgb(3_11_46/0)_24%,rgb(3_11_46/0)_78%,#030b2e_100%),linear-gradient(90deg,rgb(3_11_46/0.92)_0%,rgb(3_11_46/0.7)_36%,rgb(3_11_46/0)_68%)]"
      />
      <div className="shell py-24">
        <Reveal className="max-w-xl">
          <h2 className="title-lg">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/90">{text}</p>
          <p className="mt-7 flex gap-3.5 rounded-sm border border-white/30 bg-ink/70 p-5 leading-relaxed">
            <Info
              aria-hidden="true"
              size={22}
              className="mt-0.5 shrink-0 text-flame"
            />
            {note}
          </p>
          <ButtonLink href={action.href} className="mt-8">
            {action.label}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
