import { Reveal } from "@/components/ui/reveal";
import { site } from "@/config/site";
import { Careers } from "./careers";
import { Flights } from "./flights";
import { Forex } from "./forex";
import { Study } from "./study";
import { Tours } from "./tours";

export function Services() {
  const { title, text } = site.services;
  return (
    <div id="services">
      <div className="bg-deep pt-20 pb-16 md:pt-28 md:pb-24">
        <Reveal className="shell">
          <h2 className="title-xl max-w-[14ch]">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            {text}
          </p>
        </Reveal>
      </div>
      <Tours />
      <Flights />
      <Forex />
      <Study />
      <Careers />
    </div>
  );
}
