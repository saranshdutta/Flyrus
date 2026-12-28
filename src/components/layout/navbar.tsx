"use client";

import { m } from "framer-motion";
import { Menu, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { Logo } from "@/components/brand/logo";
import { site } from "@/config/site";

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

function useScrolled(offset: number) {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > offset,
    () => false,
  );
}

/** Finds which section crosses the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<string>("#home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of document.querySelectorAll("main section[id]")) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const scrolled = useScrolled(40);
  const active = useActiveSection();
  const dialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = () => {
    dialog.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => dialog.current?.close();

  // The menu locks page scroll, so close it first and then move to the section.
  const goTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    closeMenu();
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView();
      history.pushState(null, "", href);
    });
  };

  // Never leave the phone menu open behind the desktop bar.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 72rem)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-ink/92 shadow-[0_1px_0_rgb(184_194_230/0.14)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <a href="#home" aria-label={site.labels.homeLink} className="shrink-0">
          <Logo className="h-9 w-auto sm:h-10" />
        </a>

        <nav aria-label={site.labels.mainNav} className="hidden min-[72rem]:block">
          <ul className="flex items-center gap-7">
            {site.nav.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:bg-flame after:transition-transform after:duration-300 hover:text-white ${
                      isActive
                        ? "text-white after:scale-x-100"
                        : "text-white/85 after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={openMenu}
          aria-label={site.labels.openMenu}
          aria-haspopup="dialog"
          className="-mr-2.5 grid size-12 cursor-pointer place-items-center min-[72rem]:hidden"
        >
          <Menu aria-hidden="true" size={28} />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label={site.labels.mainNav}
        onClose={() => setMenuOpen(false)}
        className="menu-dialog m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-deep text-white"
      >
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-18 shrink-0 items-center justify-between">
            <Logo className="h-9 w-auto sm:h-10" />
            <button
              type="button"
              onClick={closeMenu}
              aria-label={site.labels.closeMenu}
              className="-mr-2.5 grid size-12 cursor-pointer place-items-center"
            >
              <X aria-hidden="true" size={28} />
            </button>
          </div>

          <nav aria-label={site.labels.mainNav} className="my-auto py-6">
            <ul>
              {site.nav.map((link, index) => (
                <m.li
                  key={link.href}
                  initial={false}
                  animate={
                    menuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: menuOpen ? 0.08 + index * 0.045 : 0,
                    ease: [0.22, 0.8, 0.24, 1],
                  }}
                >
                  <a
                    href={link.href}
                    onClick={(event) => goTo(event, link.href)}
                    aria-current={active === link.href ? "location" : undefined}
                    className="block py-2.5 font-display text-[clamp(1.75rem,8.4vw,2.75rem)] leading-tight font-bold tracking-[-0.03em] transition-colors aria-[current]:text-flame"
                  >
                    {link.label}
                  </a>
                </m.li>
              ))}
            </ul>
          </nav>

          <p className="text-mist">{site.tagline}</p>
        </div>
      </dialog>
    </header>
  );
}
