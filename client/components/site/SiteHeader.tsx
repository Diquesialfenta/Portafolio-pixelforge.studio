import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/contact";

const NAV_ITEMS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50",
        scrolled ? "backdrop-blur-md/80 bg-white/70 dark:bg-neutral-900/60 border-b border-border/60" : "bg-transparent",
      )}
    >
      <div className="container flex items-center justify-between py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden ring-1 ring-border bg-white/60 dark:bg-neutral-900/60 shadow-sm">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F3688663e783c42f7bf7841bf59d54ffd%2Fd3c3454852c646eb85cc2489d4dffa9d?format=webp&width=800"
              alt="Rafael"
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <span className="font-extrabold tracking-tight text-sm md:text-base">Rafael</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <motion.a
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="shadow-sm bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
            <a href={WHATSAPP_LINK} aria-label="Contactar por WhatsApp" target="_blank" rel="noreferrer noopener">
              WhatsApp
            </a>
          </Button>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Abrir menú"
        >
          Menú
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-sm"
          >
            <div className="container py-3 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Button asChild className="w-full bg-gradient-to-r from-green-500 to-emerald-500">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer noopener">WhatsApp</a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
