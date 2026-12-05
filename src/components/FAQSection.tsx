import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  ["¿La licencia necesita internet?", "No. Todo se procesa en la PC de la planta."],
  ["¿Dónde quedan los videos con la licencia?", "En tu PC. No se suben ni se copian."],
  ["¿Y en los servicios llave en mano?", "Los procesamos en nuestro equipo bajo NDA y los eliminamos al finalizar el servicio."],
  ["¿Puedo probarlo antes de comprar?", "Sí. La Demo es sin costo: hasta 3 puestos durante 15 días. Pedila por WhatsApp y coordinamos."],
  ["¿Cuántas PC incluye cada plan?", "Una. Cada licencia corresponde a una PC. PC adicionales: consultar."],
  ["¿Qué pasa si cambio de PC?", "Emitimos una licencia nueva para el equipo nuevo, según las condiciones del contrato."],
  ["¿Qué cuenta como puesto?", "En la Demo, los puestos creados. En los planes pagos, cada puesto documentado cuenta para el límite, esté activo o archivado."],
  ["¿Qué cámara necesito?", "Cualquier cámara con encuadre fijo del puesto."],
  ["¿Requiere GPU o servidores?", "No. Se instala en una PC con Windows."],
  ["¿Puedo firmar un NDA?", "Sí, desde la primera conversación."],
  ["¿Qué pasa con Ergo Lab y Quality Lab?", "Están en desarrollo."],
];

const FAQSection = () => (
  <section id="preguntas" className="container mx-auto scroll-mt-20 px-6 py-24">
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <span className="text-sm font-semibold uppercase tracking-wider text-primary">Preguntas</span>
      <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
        Preguntas <span className="gradient-text">frecuentes</span>
      </h2>
    </div>
    <Accordion type="single" collapsible className="mx-auto max-w-3xl">
      {faqs.map(([q, a], i) => (
        <AccordionItem key={q} value={`q${i}`} className="border-border">
          <AccordionTrigger className="text-left font-heading text-base text-foreground">{q}</AccordionTrigger>
          <AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);

export default FAQSection;
