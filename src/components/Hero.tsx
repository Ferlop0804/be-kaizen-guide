import { ChevronRight } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";
import panel from "@/assets/kaizen-lab-panel.png.asset.json";
import heroVideo from "@/assets/hero-video-optimizado.mp4.asset.json";
import heroPoster from "@/assets/hero-video-poster.jpg.asset.json";
import { assetUrl } from "@/lib/assets";

const Hero = () => (
  <section className="relative overflow-hidden pt-28 pb-20">
    <div className="container relative z-10 mx-auto px-6">
      <div className="max-w-3xl">
        <div className="animate-fade-in animation-delay-100">
          <Logo size="lg" showText={true} />
        </div>
        <div className="animate-fade-in animation-delay-200 mt-8 space-y-4">
          <h1 className="font-heading text-3xl font-bold leading-tight text-foreground md:text-5xl">
            De la filmación a la WIS en menos de una hora
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Be Kaizen analiza automáticamente los videos de tus puestos de trabajo y genera el
            estudio de tiempos, la hoja de instrucciones (WIS), la hoja combinada (SWCT) y el
            Yamazumi — sin cronómetro, sin Excel, sin salir de la planta.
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

      {/* Video panel: sits above the "Así se ve Kaizen Lab" figure so the images never cover it */}
      <div className="animate-fade-in animation-delay-400 mx-auto mt-14 max-w-5xl">
        <div className="relative overflow-hidden rounded-2xl border border-border shadow-glow-sm">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={assetUrl(heroPoster)}
            className="h-[220px] w-full object-cover sm:h-[280px] md:h-[360px]"
          >
            <source src={assetUrl(heroVideo)} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-background/25" />

          {/* AI detection overlays - hidden on mobile so they never cover the text */}
          <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
            <div className="absolute inset-0 opacity-20">
              <div
                className="animate-scan-line absolute h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent"
                style={{ top: "30%" }}
              />
              <div
                className="animate-scan-line absolute h-px w-full bg-gradient-to-r from-transparent via-primary-glow to-transparent"
                style={{ top: "60%", animationDelay: "2s" }}
              />
            </div>

            <div className="animate-fade-in animation-delay-200 absolute right-[15%] top-[18%]">
              <div className="rounded-lg border-2 border-primary/60 bg-background/20 p-2 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                  <span className="font-mono text-xs text-primary">Proceso detectado</span>
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-primary-glow">0.94</div>
              </div>
            </div>

            <div className="animate-fade-in animation-delay-400 absolute right-[9%] top-[48%]">
              <div className="rounded-lg border-2 border-primary-glow/60 bg-background/20 p-2 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-primary-glow" />
                  <span className="font-mono text-xs text-primary-glow">Tiempo ciclo</span>
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-primary">12.4s</div>
              </div>
            </div>

            <div className="animate-fade-in animation-delay-300 absolute bottom-[16%] right-[22%]">
              <div className="rounded-lg border-2 border-primary/60 bg-background/20 p-2 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-primary">Eficiencia</span>
                  <svg
                    className="h-4 w-4 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-primary-glow">+23%</div>
              </div>
            </div>

            <div className="absolute right-[6%] top-[12%] h-24 w-24 opacity-40">
              <div className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-primary" />
              <div className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-primary" />
              <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-primary" />
              <div className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-primary" />
            </div>
          </div>
        </div>
      </div>

      <figure className="animate-fade-in animation-delay-500 mx-auto mt-16 max-w-6xl">
        <figcaption className="mb-6 text-center font-heading text-2xl font-bold md:text-3xl">
          Así se ve <span className="gradient-text">Kaizen Lab</span>
        </figcaption>
        <img
          src={assetUrl(panel)}
          alt="Panel de Kaizen Lab con el análisis de un puesto: video, pasos detectados y tiempos por elemento"
          loading="lazy"
          className="w-full rounded-2xl border border-border shadow-glow-sm"
        />
      </figure>
    </div>
  </section>
);

export default Hero;
