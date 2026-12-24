import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HOW_IT_WORKS = [
  { step: "1", title: "Attach a VCF file", desc: "A VCF file lists the places where a genome differs from the reference. In this demo it stays in your browser and is not read." },
  { step: "2", title: "Add medications", desc: "Pick from 25 medications that have known interactions with genes." },
  { step: "3", title: "Match gene to drug", desc: "A real tool would work out how well each gene does its job. Here the gene results are fixed samples." },
  { step: "4", title: "Read the report", desc: "Each drug is marked safe, adjust or avoid, with the gene behind it and the CPIC evidence level." },
];

const GENES = [
  { name: "CYP2D6", role: "Opioids, Antidepressants, Beta-blockers" },
  { name: "CYP2C19", role: "PPIs, Antiplatelets, SSRIs" },
  { name: "CYP2C9", role: "NSAIDs, Anticoagulants, Antiepileptics" },
  { name: "VKORC1", role: "Vitamin K antagonists" },
  { name: "SLCO1B1", role: "Statins, Anticancer agents" },
  { name: "DPYD", role: "Fluoropyrimidines (5-FU, Capecitabine)" },
  { name: "TPMT", role: "Thiopurines (6-MP, Azathioprine)" },
  { name: "HLA-B", role: "Abacavir, Carbamazepine, Allopurinol" },
];

export function InfoSections() {
  const howRef = useRef<HTMLElement>(null);
  const geneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = howRef.current?.querySelectorAll(".how-card");
    cards?.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });

    const genePills = geneRef.current?.querySelectorAll(".gene-pill");
    genePills?.forEach((pill, i) => {
      gsap.fromTo(
        pill,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: i * 0.08,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: pill,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <>
      {/* How It Works */}
      <section ref={howRef} id="how-it-works" className="py-24 relative">
        <div className="absolute inset-0 hex-bg opacity-40 pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-semibold mb-4">
              How the demo works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The steps follow a real report. The results are samples.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={step.step} className="how-card pgx-card rounded-2xl p-6 glow-border relative group">
                {/* Connector line */}
                {idx < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 border-t border-dashed border-primary/30 z-10" />
                )}

                <div className="text-2xl text-primary mb-3">{step.step}</div>
                <h3 className="text-foreground font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Genes Section */}
      <section ref={geneRef} id="genes" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 80% 50%, hsl(270 80% 65% / 0.05) 0%, transparent 60%), radial-gradient(ellipse at 20% 50%, hsl(185 100% 50% / 0.05) 0%, transparent 60%)"
        }} />
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold mb-4">
              Genes that matter most
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm">
              Eight genes with well-studied effects on common drugs
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GENES.map((gene) => (
              <div
                key={gene.name}
                className="gene-pill pgx-card rounded-xl p-4 glow-border group cursor-default"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-primary font-bold font-mono text-lg">{gene.name}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{gene.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About section */}
      <section id="about" className="py-24 border-t border-border/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-semibold mb-6">
                What pharmacogenomics is
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Pharmacogenomics (PGx) studies how genes affect a person's response to drugs. This relatively new field combines pharmacology (the science of drugs) and genomics (the study of genes and their functions).
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Knowing how a person's genes affect a drug can help a clinician choose the drug and the dose. That needs an accredited test and a professional to read it, not this demo.
              </p>
            </div>
            <div className="space-y-3">
              {[
                { label: "CPIC (Clinical Pharmacogenetics Implementation Consortium)", desc: "Level A-C gene-drug pair guidelines", color: "primary" },
                { label: "PharmGKB Database", desc: "Curated pharmacogenomic knowledge", color: "safe" },
                { label: "FDA PGx Table", desc: "Drug labeling with pharmacogenomic information", color: "warn" },
                { label: "DPWG Guidelines", desc: "Dutch Pharmacogenetics Working Group", color: "primary" },
              ].map((source) => (
                <div key={source.label} className="pgx-card rounded-xl p-4 flex items-center gap-4">
                  <div className={`w-2 h-8 rounded-full flex-shrink-0`} style={{
                    background: source.color === "primary" ? "hsl(var(--primary))" :
                      source.color === "safe" ? "hsl(var(--safe))" : "hsl(var(--warn))"
                  }} />
                  <div>
                    <div className="text-foreground text-sm font-medium">{source.label}</div>
                    <div className="text-muted-foreground text-xs mt-0.5">{source.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
