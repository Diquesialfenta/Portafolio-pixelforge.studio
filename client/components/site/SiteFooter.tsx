import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer id="footer" className="relative border-t border-border/60 mt-24">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Rafael — Diseños, contenido y landing pages con experiencia.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="flex items-center gap-4">
          <a href={WHATSAPP_LINK} className="text-sm hover:underline" target="_blank" rel="noreferrer noopener">WhatsApp</a>
          <a href="#servicios" className="text-sm hover:underline">Servicios</a>
          <a href="#trabajos" className="text-sm hover:underline">Trabajos</a>
        </motion.div>
      </div>
    </footer>
  );
}
