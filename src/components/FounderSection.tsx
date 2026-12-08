import fundador from "@/assets/fundador.jpg.asset.json";
import { assetUrl } from "@/lib/assets";

const FounderSection = () => (
  <section id="nosotros" className="container mx-auto scroll-mt-20 px-6 py-24">
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="text-sm font-semibold uppercase tracking-wider text-primary">Nosotros</span>
      <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
        Quién está <span className="gradient-text">detrás</span>
      </h2>
    </div>
    <div className="mx-auto max-w-xl text-center">
      <img src={assetUrl(fundador)} alt="Fernando López, fundador de Be Kaizen" loading="lazy" className="mx-auto aspect-[4/5] w-64 rounded-2xl border border-border object-cover shadow-glow-sm" />
      <p className="mt-8 leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">Fernando López</span>, fundador de Be Kaizen. Licenciado en comercio exterior con 25 años de experiencia en manufactura y mejora continua (15 de ellos en Toyota y 10 en Toyota Boshoku, como jefe de control de producción).
      </p>
    </div>
  </section>
);

export default FounderSection;
