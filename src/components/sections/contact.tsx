import { Mail, MessageCircle } from "lucide-react";
import { LOGO_PATHS } from "@/components/brand/logo-paths";
import { ButtonLink } from "@/components/ui/button-link";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { Reveal } from "@/components/ui/reveal";
import { contactLinks, site } from "@/config/site";

export function Contact() {
  const { title, text } = site.contactSection;
  const { whatsapp, email } = site.contact;
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-brand pt-24 pb-64 sm:pb-72 lg:py-36"
    >
      {/* The logo's own plane and trail, leaving the frame. */}
      <svg
        aria-hidden="true"
        viewBox="420 100 520 190"
        className="absolute right-[-8%] bottom-10 -z-10 w-[86%] max-w-[34rem] lg:right-[-6%] lg:bottom-[8%] lg:w-[50%] lg:max-w-none"
        fill="#FF741F"
        fillRule="evenodd"
      >
        <path d={LOGO_PATHS.trail} />
        <path d={LOGO_PATHS.plane} />
      </svg>
      <div className="shell">
        <Reveal className="max-w-2xl">
          <h2 className="title-xl">{title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
            {text}
          </p>
          <ul className="mt-10 grid max-w-xl gap-6 sm:grid-cols-2">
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
                className="w-full bg-brand"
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
      </div>
    </section>
  );
}
