import { Contact } from "@/components/sections/contact";
import { Destinations } from "@/components/sections/destinations";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { NorthernLights } from "@/components/sections/northern-lights";
import { Services } from "@/components/sections/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Destinations />
      <NorthernLights />
      <Services />
      <Gallery />
      <Contact />
    </>
  );
}
