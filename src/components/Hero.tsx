import { ChevronRight } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";
import panel from "@/assets/kaizen-lab-panel.png.asset.json";

const Hero = () => (
  <section className="relative overflow-hidden pt-28 pb-20">
    <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-60" />
    <div className="container relative z-10 mx-auto px-6">
      <div className="max-w-3xl">
        <div className="animate-fade-in animation-delay-100">
          <Logo size="lg" showText={true} />
        </div>
        <div className="animate-fade-in animation-delay-200 mt-8 space-y-4">
          <h1 className="font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">De la filmación a la WIS en menos de una hora</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Be Kaizen analiza automáticamente los videos de tus puestos de trabajo y genera el estudio de tiempos, la hoja de instrucciones (WIS), la hoja combinada (SWCT) y el Yamazumi — sin cronómetro, sin Excel, sin salir de la planta.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            ✓ Con licencia: procesamiento 100% local · El video no sale de la planta
          </div>
        </div>
        <div className="animate-fade-in animation-delay-300 mt-8">
          <WhatsAppButton variant="hero" size="xl">
            Agendá una demo
            <ChevronRight className="h-5 w-5" />
          </WhatsAppButton>
        </div>
      </div>

      <figure className="animate-fade-in animation-delay-400 mx-auto mt-16 max-w-6xl">
        <figcaption className="mb-6 text-center font-heading text-2xl font-bold md:text-3xl">
          Así se ve <span className="gradient-text">Kaizen Lab</span>
        </figcaption>
        <img
          src={panel.url}
          alt="Panel de Kaizen Lab con el análisis de un puesto: video, pasos detectados y tiempos por elemento"
          loading="lazy"
          className="w-full rounded-2xl border border-border shadow-glow-sm"
        />
      </figure>
    </div>
  </section>
);

export default Hero;
