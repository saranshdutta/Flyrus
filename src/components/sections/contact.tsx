import { Mail, MessageCircle } from "lucide-react";
import { LOGO_PATHS } from "@/components/brand/logo-paths";
import { ButtonLink } from "@/components/ui/button-link";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { Reveal } from "@/components/ui/reveal";
import { contactLinks, site } from "@/config/site";

export function Contact() {
  const { title, text, team } = site.contactSection;
  const { whatsapp, email } = site.contact;
  return (
    <section
      id="contact"
      className="overflow-hidden bg-brand py-20 md:py-28"
    >
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="max-w-2xl lg:col-span-7">
          <h2 className="title-xl">{title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
            {text}
          </p>
          <ul className="mt-10 grid max-w-xl gap-6 sm:grid-cols-2 lg:max-w-xs lg:grid-cols-1 xl:max-w-xl xl:grid-cols-2">
            <li>
              <ButtonLink
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <MessageCircle aria-hidden="true" size={20} />
                {whatsapp.label}
              </ButtonLink>
              <p className="mt-3 flex flex-wrap items-center gap-2">
                {whatsapp.display}
                {whatsapp.isPlaceholder && <PlaceholderTag />}
              </p>
            </li>
            <li>
              <ButtonLink
                href={contactLinks.email}
                variant="outline"
                className="w-full"
              >
                <Mail aria-hidden="true" size={20} />
                {email.label}
              </ButtonLink>
              <p className="mt-3 flex flex-wrap items-center gap-2">
                {email.display}
                {email.isPlaceholder && <PlaceholderTag />}
              </p>
            </li>
          </ul>
        </Reveal>

        <Reveal
          delay={0.12}
          className="flex flex-col justify-between gap-12 lg:col-span-5 lg:pt-2"
        >
          <div className="max-w-md">
            <h3 className="text-[1.625rem] leading-[1.1] md:text-[2rem]">
              {team.title}
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              {team.text}
            </p>
          </div>
          {/* The logo's own plane and trail, cropped to their exact edges, so nothing is cut. */}
          <svg
            aria-hidden="true"
            viewBox="425 116 503 163"
            className="w-full max-w-md self-end lg:max-w-none"
            fill="#FF741F"
            fillRule="evenodd"
          >
            <path d={LOGO_PATHS.trail} />
            <path d={LOGO_PATHS.plane} />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
