export default function Research() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Research</h1>
      <p className="text-lg text-neutral-700 leading-relaxed">
        My research interests lie in <strong>AI in Healthcare</strong>, training-free
        LLM optimization for quantitative clinical calculations, and multimodal
        retrieval under limited compute constraints.
      </p>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b border-neutral-200 pb-2">
          Selected Topics & Notes
        </h2>
        <ul className="space-y-3 text-base md:text-lg text-neutral-700 list-disc pl-5">
          <li>Training-free LLM optimization & benchmarks (MedCalc-Bench, MIMIC-IV).</li>
          <li>Large-scale mathematical & logistics optimization with LLMs.</li>
          <li>Lifelong online learning & lightweight multimodal systems.</li>
        </ul>
      </section>
    </div>
  );
}