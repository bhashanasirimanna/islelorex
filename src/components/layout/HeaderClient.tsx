"use client";

import { IconChevronDown, IconMenu2, IconX } from "@tabler/icons-react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";
import { SoundButton } from "./SoundButton";

type NavLink = { label: string; href: string | null };
type Props = {
  locale: string;
  languages: { code: string; name: string }[];
  links: Record<"home" | "about" | "destination" | "contacts" | "inquire", NavLink>;
  tours: NavLink[];
  labels: Record<"menu" | "tours" | "open" | "close" | "language" | "logo" | "soundOn" | "soundOff", string>;
};

const navItem = "label-16 flex items-center gap-[10px] py-[12px] whitespace-nowrap";
const dropdownItem = "label-16 block w-full p-[12px] text-left whitespace-nowrap text-nav hover:bg-primary-10 focus-visible:bg-primary-10";

function Dropdown({ label, trigger, triggerClass, align, children }: {
  label?: string; trigger: ReactNode; triggerClass: string; align: string; children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button ref={button} type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)} className={triggerClass}>
        {trigger}
        <IconChevronDown size={20} stroke={1.25} aria-hidden className={open ? "rotate-180" : ""} />
      </button>
      {open && (
        <div className={`absolute top-full mt-[8px] flex min-w-[199px] flex-col gap-[4px] bg-white p-[10px] shadow-dropdown ${align}`}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export function HeaderClient({ locale, languages, links, tours, labels }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;
  const soundLabels = { on: labels.soundOn, off: labels.soundOff };
  const closeMenu = () => setMenuOpen(false);
  const languageLinks = (close?: () => void) =>
    languages.map(({ code, name }) => (
      <a
        key={code} href={`/${code}`} lang={code} hrefLang={code} onClick={close}
        aria-current={code === locale ? "true" : undefined}
        className={`${dropdownItem} ${code === locale ? "bg-primary-10" : ""}`}
      >
        {name}
      </a>
    ));

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
      className={`header-fade fixed inset-x-0 top-0 z-50 ${solid ? "h-[79.5px] text-nav" : "h-[81.5px] pb-px text-white"}`}
    >
      {/* Both backgrounds are always there and fade into each other, because a gradient cannot change colour gradually. */}
      <div aria-hidden className={`header-fade absolute inset-0 -z-10 border-b border-line bg-linear-to-b from-[#151515cb] to-[#15151500] ${solid ? "opacity-0" : ""}`} />
      <div aria-hidden className={`header-fade absolute inset-0 -z-10 bg-[#ffffffd6] backdrop-blur-[14.4px] ${solid ? "" : "opacity-0"}`} />
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-gutter">
        <SmartLink href={links.home.href} label={labels.logo} className="relative block h-[44px] w-[101.005px] shrink-0">
          {(["white", "color"] as const).map((logo) => (
            <Image
              key={logo} src={`/brand/header-logo-${logo}.svg`} alt="" width={101} height={48} loading="eager"
              className={`header-fade absolute bottom-0 left-0 h-[47.62px] w-full max-w-none ${(logo === "color") === solid ? "" : "opacity-0"}`}
            />
          ))}
        </SmartLink>

        <nav aria-label={labels.menu} className="hidden items-center gap-[32px] xl:flex">
          <SmartLink href={links.home.href} current className={`${navItem} header-fade [transition-property:border-color]! border-b-[1.5px] ${solid ? "border-primary-30" : "border-white"}`}>
            {links.home.label}
          </SmartLink>
          <SmartLink href={links.about.href} className={navItem}>{links.about.label}</SmartLink>
          <SmartLink href={links.destination.href} className={navItem}>{links.destination.label}</SmartLink>
          <Dropdown trigger={labels.tours} triggerClass={navItem} align="left-0">
            {(close) => tours.map((tour) => (
              <SmartLink key={tour.label} href={tour.href} onClick={close} className={dropdownItem}>{tour.label}</SmartLink>
            ))}
          </Dropdown>
          <SmartLink href={links.contacts.href} className={navItem}>{links.contacts.label}</SmartLink>
        </nav>

        {/* The sound button and switcher are placed outside the flow so the menu keeps its Figma position. */}
        <div className="relative hidden xl:block">
          <div className="absolute top-0 right-full mr-[24px] flex items-center gap-[8px]">
            <SoundButton labels={soundLabels} />
            <Dropdown label={`${labels.language}: ${locale.toUpperCase()}`} trigger={locale.toUpperCase()} triggerClass={`${navItem} gap-[4px]`} align="right-0">
              {(close) => languageLinks(close)}
            </Dropdown>
          </div>
          <Button href={links.inquire.href} variant={solid ? "navCta" : "outlineWhite"} className="header-fade whitespace-nowrap">{links.inquire.label}</Button>
        </div>

        <div className="flex items-center xl:hidden">
          <SoundButton labels={soundLabels} />
          <button
            ref={menuButton} type="button" aria-expanded={menuOpen} aria-controls="mobile-menu"
            aria-label={menuOpen ? labels.close : labels.open} onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-[48px] items-center justify-center"
          >
            {menuOpen ? <IconX size={28} stroke={1.25} aria-hidden /> : <IconMenu2 size={28} stroke={1.25} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Covers the page while the menu is open: a tap or swipe outside closes the menu and does not press what is underneath. */}
      {menuOpen && <div aria-hidden data-menu-cover onClick={closeMenu} onPointerCancel={closeMenu} className="fixed inset-0 -z-20 xl:hidden" />}
      <nav
        id="mobile-menu" aria-label={labels.menu} data-lenis-prevent data-open={menuOpen}
        className="menu-drop absolute inset-x-0 top-full max-h-[calc(100dvh-79.5px)] overflow-y-auto bg-[#ffffffd6] backdrop-blur-[14.4px] px-[calc(var(--gutter)-12px)] pt-[12px] pb-[24px] shadow-dropdown xl:hidden"
      >
        {[links.home, links.about, links.destination, ...tours, links.contacts].map((link) => (
          <SmartLink key={link.label} href={link.href} onClick={closeMenu} className={dropdownItem}>{link.label}</SmartLink>
        ))}
        <div role="group" aria-label={labels.language} className="my-[12px] flex border-y border-line py-[12px]">{languageLinks()}</div>
        <div className="px-[12px]">
          <Button href={links.inquire.href} variant="navCta" className="w-full">{links.inquire.label}</Button>
        </div>
      </nav>
    </header>
  );
}
