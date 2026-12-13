import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import logo from "@/assets/logo.svg";
import { fetchSharedBlock, useSharedFields } from "../lib/vunora";

export const APP_URL = "https://app.kachingga.com";

export function EntrarButton({ className = "" }: { className?: string }) {
  const sb = fetchSharedBlock("aa4b3fe137324849");
  const f = useSharedFields(sb.data);
  return (
    <a
      href={APP_URL}
      className={`inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition hover:opacity-90 ${className}`}
    >
      {f.link_label_1 ?? 'Entrar'}
    </a>
  );
}

function ThemeToggle() {
  const sb = fetchSharedBlock("aa4b3fe137324849");
  const f = useSharedFields(sb.data);
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("tema", next ? "oscuro" : "claro");
    } catch {}
    setDark(next);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? (f.button_label_1 ?? 'Pasar a modo claro') : (f.button_label_2 ?? 'Pasar a modo oscuro')}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-primary transition hover:bg-muted"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export function SiteHeader() {
  const sb = fetchSharedBlock("aa4b3fe137324849");
  const f = useSharedFields(sb.data);
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="" className="h-9 w-9" />
          <span className="font-display text-xl font-extrabold text-primary">{f.text_1 ?? 'Kachingga'}</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <EntrarButton className="px-5 py-2 text-sm" />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const sb = fetchSharedBlock("aa4b3fe137324849");
  const f = useSharedFields(sb.data);
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <span>{f.text_2 ?? 'Kachingga · Cuentas claras. Amistades intactas.'}</span>
        <div className="flex gap-5">
          <Link to="/privacidad" className="hover:text-primary">{f.text_3 ?? 'Privacidad'}</Link>
          <Link to="/terminos" className="hover:text-primary">{f.text_4 ?? 'Términos'}</Link>
          <a href="mailto:hola@kachingga.com" className="hover:text-primary">{f.link_label_2 ?? 'hola@kachingga.com'}</a>
          <Link to="/seguridad" className="hover:text-primary">{f.text_5 ?? 'Seguridad'}</Link>
        </div>
      </div>
    </footer>
  );
}

type Shot = { light: string; dark: string };

function Screenshot({ src, alt, w, h, className }: { src: Shot; alt: string; w: number; h: number; className: string }) {
  return (
    <>
      <img src={src.light} alt={alt} width={w} height={h} loading="lazy" className={`${className} dark:hidden`} />
      <img src={src.dark} alt={alt} width={w} height={h} loading="lazy" className={`${className} hidden dark:block`} />
    </>
  );
}

export function PhoneFrame({ src, alt }: { src: Shot; alt: string }) {
  return (
    <div className="mx-auto w-[240px] rounded-[2.6rem] bg-foreground p-2.5 dark:bg-card dark:ring-1 dark:ring-border shadow-2xl sm:w-[270px]">
      <Screenshot src={src} alt={alt} w={887} h={1920} className="w-full rounded-[2.1rem]" />
    </div>
  );
}

export function BrowserFrame({ src, alt }: { src: Shot; alt: string }) {
  const sb = fetchSharedBlock("aa4b3fe137324849");
  const f = useSharedFields(sb.data);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="h-2.5 w-2.5 rounded-full bg-peach" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary/40" />
        <span className="ml-3 flex-1 truncate rounded-md bg-background px-3 py-0.5 text-xs text-muted-foreground">{f.app_kachingga_com_1 ?? 'app.kachingga.com'}</span>
      </div>
      <Screenshot src={src} alt={alt} w={1920} h={1200} className="block w-full" />
    </div>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
