import { Camera, ListOrdered, FileDown } from "lucide-react";

const steps = [
  { step: "01", icon: Camera, title: "Filmá el puesto", description: "Con cualquier cámara, sin cronómetro." },
  { step: "02", icon: ListOrdered, title: "Declarás los pasos", description: "Indicás cuántos pasos tiene el ciclo y el sistema detecta los ciclos y mide los tiempos." },
  { step: "03", icon: FileDown, title: "Descargás los entregables", description: "WIS, estudio de tiempos, hoja combinada y Yamazumi." },
];

const HowItWorks = () => (
  <section id="como-funciona" className="relative scroll-mt-20 overflow-hidden py-24">
    <div className="container mx-auto px-6">
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Cómo funciona</span>
        <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
          De la filmación a la WIS en <span className="gradient-text">tres pasos</span>
        </h2>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((item, index) => (
          <div key={item.step} className="relative animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
            <div className="group relative h-full rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/50">
              <div className="absolute -top-4 left-8">
                <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">{item.step}</span>
              </div>
              <div className="mb-6 mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-3 font-heading text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
