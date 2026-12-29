import { Careers } from "./careers";
import { Flights } from "./flights";
import { Forex } from "./forex";
import { Study } from "./study";
import { Tours } from "./tours";

export function Services() {
  return (
    <div id="services">
      <Tours />
      <Flights />
      <Forex />
      <Study />
      <Careers />
    </div>
  );
}
