import ScrollText from "@/components/fx/ScrollText";

/* A one-line statement between About and the work; its words light up as it
   scrolls past. Words in *stars* get the brand gradient. */
export default function Manifesto() {
  return (
    <section aria-label="What I do" className="py-20 sm:py-28">
      <div className="container-custom">
        <p className="eyebrow mb-6">The short version</p>
        <ScrollText
          className="max-w-5xl text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-fg"
          text="I don't stop at the notebook. I train models, wire them into *real* products and ship them, so farmers, travellers and students can *open* them today, not someday."
        />
      </div>
    </section>
  );
}
