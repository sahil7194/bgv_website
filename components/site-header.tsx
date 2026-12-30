"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Laptop, Menu, Truck, X } from "lucide-react";
import { signInUrl } from "@/lib/company";
import { Logo } from "./logo";

const solutions = [
  { href: "/solutions/white-collar", icon: Laptop, name: "White-collar hiring", text: "Office, IT, finance and management roles" },
  { href: "/solutions/blue-collar", icon: Truck, name: "Blue-collar hiring", text: "Drivers, delivery, warehouse and plant staff" },
];

const links = [
  { href: "/candidates", name: "For candidates" },
  { href: "/blog", name: "Blog" },
  { href: "/about", name: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState<"solutions" | "menu" | null>(null);
  const header = useRef<HTMLElement>(null);
  const close = () => setOpen(null);
  const toggle = (name: "solutions" | "menu") => setOpen(open === name ? null : name);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      header.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
    };
    const onPress = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPress);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap site-header-inner">
        <Logo onClick={close} />
        <nav className="desktop-only" aria-label="Main">
          <Link href="/checks" onClick={close}>Checks</Link>
          <button type="button" className="nav-dropdown-button" aria-expanded={open === "solutions"} aria-controls="solutions-menu" onClick={() => toggle("solutions")}>
            Solutions
            <ChevronDown size={16} aria-hidden />
          </button>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>{link.name}</Link>
          ))}
        </nav>
        <div className="header-actions">
          {signInUrl && <a className="desktop-only" href={signInUrl}>Sign in</a>}
          <Link className="btn-primary btn-small" href="/book-a-demo" onClick={close}>Book a demo</Link>
          <button type="button" className="mobile-only menu-button" aria-label="Menu" aria-expanded={open === "menu"} aria-controls="mobile-menu" onClick={() => toggle("menu")}>
            {open === "menu" ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      <div className="nav-dropdown" id="solutions-menu" hidden={open !== "solutions"}>
        {solutions.map(({ href, icon: Icon, name, text }) => (
          <Link key={href} href={href} onClick={close}>
            <span className="icon-tile"><Icon size={20} aria-hidden /></span>
            <span><b>{name}</b><small>{text}</small></span>
          </Link>
        ))}
      </div>
      <nav className="mobile-menu" id="mobile-menu" aria-label="Menu" hidden={open !== "menu"}>
        {[{ href: "/checks", name: "Checks" }, ...solutions, ...links].map((link) => (
          <Link key={link.href} href={link.href} onClick={close}>{link.name}</Link>
        ))}
        {signInUrl && <a href={signInUrl}>Sign in</a>}
      </nav>
    </header>
  );
}
