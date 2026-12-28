import { Logo } from "@/components/brand/logo";
import { PlaceholderTag } from "@/components/ui/placeholder-tag";
import { SocialIcon } from "@/components/ui/social-icon";
import { clips, photos } from "@/config/media";
import { contactLinks, site } from "@/config/site";

const textLink =
  "inline-block py-1 text-mist underline-offset-4 transition-colors hover:text-white hover:underline";

export function Footer() {
  const { whatsapp, email } = site.contact;
  const labels = site.footer;
  return (
    <footer className="bg-ink pt-16 pb-10 md:pt-24">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr] lg:gap-10">
          <div className="md:col-span-2 lg:col-span-1">
            <Logo variant="full" className="h-auto w-64" />
            <p className="mt-6 text-lg">{site.tagline}</p>
          </div>

          <nav aria-label={site.labels.footerNav}>
            <h2 className="text-xl">{labels.linksTitle}</h2>
            <ul className="mt-4">
              {site.nav.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={textLink}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xl">{labels.contactTitle}</h2>
            <ul className="mt-4 space-y-1">
              <li className="flex flex-wrap items-center gap-2">
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${whatsapp.display}`}
                  className={textLink}
                >
                  {whatsapp.display}
                </a>
                {whatsapp.isPlaceholder && <PlaceholderTag />}
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <a href={contactLinks.email} className={textLink}>
                  {email.display}
                </a>
                {email.isPlaceholder && <PlaceholderTag />}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl">{labels.socialTitle}</h2>
            <ul className="mt-3 -ml-2.5 flex flex-wrap">
              {site.social.map((profile) => (
                <li key={profile.network}>
                  {profile.url ? (
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={profile.label}
                      className="grid size-11 place-items-center transition-colors hover:text-flame"
                    >
                      <SocialIcon network={profile.network} />
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label={`${profile.label}, ${site.labels.socialPending}`}
                      title={`${profile.label}: ${site.labels.socialPending}`}
                      className="grid size-11 place-items-center text-mist/60"
                    >
                      <SocialIcon network={profile.network} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 text-[0.9375rem]">
          <details>
            <summary className="w-fit cursor-pointer py-1 text-mist hover:text-white">
              {labels.creditsTitle}
            </summary>
            <p className="mt-4 max-w-2xl text-mist">{labels.creditsNote}</p>
            <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-mist md:grid-cols-2">
              {[...Object.values(photos), ...Object.values(clips)].map(
                ({ src, alt, credit }) => (
                  <li key={src}>
                    {alt}:{" "}
                    <a
                      href={credit.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline underline-offset-4"
                    >
                      {credit.author}
                    </a>
                    ,{" "}
                    <a
                      href={credit.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:text-white"
                    >
                      {credit.license}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </details>
          <p className="mt-4 text-mist">{labels.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
