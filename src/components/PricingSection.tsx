import { Check, ChevronRight } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

const plans = [
  { name: "Demo", price: "Sin costo", period: "15 días", limit: "Hasta 3 puestos", desc: "Para probar Kaizen Lab en tu planta.", cta: "Solicitar prueba", annual: false, highlighted: false },
  { name: "Starter", price: "USD 4.900/año", period: "12 meses", limit: "Hasta 10 puestos documentados", cta: "Agendá una demo", annual: true, highlighted: false },
  { name: "Starter Plus", price: "USD 6.900/año", period: "12 meses", limit: "Hasta 20 puestos documentados", cta: "Agendá una demo", annual: true, highlighted: false },
  { name: "Professional", price: "USD 9.900/año", period: "12 meses", limit: "Hasta 30 puestos documentados", cta: "Agendá una demo", annual: true, highlighted: true },
  { name: "Business", price: "A cotizar", period: "12 meses", limit: "1 planta con puestos ilimitados", cta: "Pedir cotización", annual: false, highlighted: false },
];

const included = ["1 planta", "líneas ilimitadas", "1 licencia (1 PC)", "videos ilimitados", "WIS con foto o esqueleto por paso", "Estudio de tiempos (TO · TN · TE)", "Hoja Combinada SWCT", "Yamazumi con línea de Takt", "Headcount por puesto", "Comparativo antes/después"];

const PricingSection = () => (
  <section id="precios" className="relative scroll-mt-20 py-24">
    <div className="pointer-events-none absolute inset-0 bg-hero-glow opacity-40" />
    <div className="container relative z-10 mx-auto px-6">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Precios</span>
        <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
          Planes y <span className="gradient-text">precios</span>
        </h2>
        <p className="mt-6 text-lg text-muted-foreground">
          Precio anual en USD, más IVA. Videos ilimitados. Con licencia, todo se procesa en la PC de la planta.
        </p>
      </div>

      <div className="mx-auto grid max-w-7xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map((p) => (
          <article key={p.name} className={`relative flex flex-col rounded-2xl bg-card p-6 transition-all duration-300 hover:-translate-y-1 ${p.highlighted ? "border-2 border-primary shadow-glow-sm" : "border border-border hover:border-primary/50"}`}>
            {p.highlighted && (
              <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Recomendado</span>
            )}
            <h3 className="mt-2 font-heading text-xl font-bold">{p.name}</h3>
            {p.desc && <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>}
            <div className="my-5 border-y border-border py-4">
              <div className="font-heading text-2xl font-bold text-foreground">{p.price}</div>
              {p.annual && <div className="mt-1 text-xs text-muted-foreground">Facturación anual adelantada</div>}
            </div>
            <ul className="mb-6 space-y-2 text-sm">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p.period}</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p.limit}</li>
            </ul>
            <WhatsAppButton variant={p.highlighted ? "hero" : "outline"} size="lg" className="mt-auto w-full">
              {p.cta}
              <ChevronRight className="h-4 w-4" />
            </WhatsAppButton>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-border bg-card p-6 md:p-8">
        <h3 className="font-heading text-lg font-semibold">Todos los planes incluyen:</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{included.join(" · ")}.</p>
      </div>

      <div className="mx-auto mt-6 max-w-5xl space-y-2 text-xs leading-relaxed text-muted-foreground">
        <p>En la Demo, los puestos creados cuentan para el límite. En los planes pagos, cada puesto documentado cuenta para el límite, esté activo o archivado.</p>
        <p>Podés pasar a un plan superior cuando quieras: pagás la diferencia proporcional a los meses que quedan de tu contrato y tu licencia se actualiza sin reinstalar. Los cambios a un plan inferior se aplican en la renovación.</p>
        <p>PC adicional: consultar. ¿Más de una planta? Escribinos.</p>
      </div>
    </div>
  </section>
);

export default PricingSection;
