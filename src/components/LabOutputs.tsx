import wis from "@/assets/entregable-wis.png.asset.json";
import tiempos from "@/assets/entregable-tiempos.png.asset.json";
import swct from "@/assets/entregable-swct.png.asset.json";
import yamazumi from "@/assets/entregable-yamazumi.png.asset.json";
import antesDespues from "@/assets/antes-despues.png.asset.json";
import { assetUrl } from "@/lib/assets";

const outputs = [
  { img: assetUrl(wis), alt: "Ejemplo de Hoja de Instrucciones de Trabajo con foto por paso y puntos clave", title: "Hoja de Instrucciones de Trabajo (WIS)" },
  { img: assetUrl(tiempos), alt: "Ejemplo de estudio de tiempos con TO, FV, TN, suplemento y TE por elemento", title: "Estudio de tiempos (TO, FV, TN, suplemento, TE)" },
  { img: assetUrl(swct), alt: "Ejemplo de Hoja Combinada de Trabajo con tiempos manual, máquina y desplazamiento", title: "Hoja Combinada (SWCT)" },
  { img: assetUrl(yamazumi), alt: "Ejemplo de gráfico Yamazumi con línea de Takt", title: "Yamazumi con línea de Takt" },
];

const LabOutputs = () => (
  <section className="relative py-24">
    <div className="container mx-auto px-6">
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Entregables</span>
        <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
          ¿Qué genera <span className="gradient-text">Kaizen Lab</span>?
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {outputs.map((o) => (
          <article key={o.title} className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-glow-sm">
            <img src={o.img} alt={o.alt} loading="lazy" className="w-full border-b border-border bg-secondary/30 object-contain" />
            <h3 className="p-6 font-heading text-lg font-semibold text-foreground">{o.title}</h3>
          </article>
        ))}
      </div>

      <div className="mt-16 grid items-center gap-8 rounded-2xl border border-border bg-card p-6 md:p-10 lg:grid-cols-2">
        <div>
          <h3 className="font-heading text-2xl font-bold md:text-3xl">Antes y después de cada mejora Kaizen</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Compará dos estudios del mismo puesto: delta por elemento y variación de ciclo, guardado como evidencia para auditoría.
          </p>
        </div>
        <img src={assetUrl(antesDespues)} alt="Comparativo antes y después de un puesto con delta por elemento y variación de ciclo" loading="lazy" className="w-full rounded-xl border border-border" />
      </div>
    </div>
  </section>
);

export default LabOutputs;
