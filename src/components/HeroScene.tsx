import { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { DNAHelix } from "./DNAHelix";
import { gsap } from "gsap";

export function HeroScene() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      canvasWrapRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.5 }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1 },
        "-=1"
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        badgesRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        "-=0.4"
      );
  }, []);

  const scrollToAnalysis = () => {
    document.getElementById("analysis")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-glow pointer-events-none" />

      {/* Data stream lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
            style={{
              left: `${15 + i * 14}%`,
              top: 0,
              bottom: 0,
              animationDelay: `${i * 0.8}s`,
              animation: "data-stream 4s ease-in-out infinite",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div ref={titleRef} className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-foreground">
                The same dose does not suit every gene
              </h1>
            </div>

            <p ref={subtitleRef} className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Some people break a drug down too slowly, others too fast. This demo shows how a pharmacogenomic report explains that, using sample results from CPIC guidance.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <button
                onClick={scrollToAnalysis}
                className="btn-primary px-8 py-4 rounded-xl font-medium inline-flex items-center gap-3 group"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Try the sample report
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <a
                href="#how-it-works"
                className="btn-ghost px-8 py-4 rounded-xl font-medium inline-flex items-center gap-2"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Right: 3D Canvas */}
          <div ref={canvasWrapRef} className="relative h-[500px] lg:h-[650px]">
            {/* Glow behind canvas */}
            <div className="absolute inset-0 rounded-3xl" style={{
              background: "radial-gradient(ellipse at center, hsl(185 100% 50% / 0.1) 0%, transparent 70%)"
            }} />

            <Canvas
              camera={{ position: [0, 0, 6], fov: 50 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: "transparent" }}
              dpr={[1, 1.5]}
            >
              <ambientLight intensity={0.2} />
              <pointLight position={[5, 5, 5]} intensity={1} color="#00f5ff" />
              <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7c3aed" />
              <pointLight position={[0, 8, 0]} intensity={0.3} color="#00f5ff" />

              <Suspense fallback={null}>
                <Stars radius={50} depth={20} count={800} factor={3} saturation={0} fade speed={0.5} />
                <DNAHelix speed={0.25} />
              </Suspense>

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate={false}
                maxPolarAngle={Math.PI * 0.7}
                minPolarAngle={Math.PI * 0.3}
              />
            </Canvas>

            {/* Floating info cards */}
            <div className="absolute top-8 right-4 pgx-card px-3 py-2 rounded-lg text-xs font-mono" style={{ animationDelay: "0s" }}>
              <div className="text-primary">CYP2D6 *4/*4</div>
              <div className="text-muted-foreground text-[11px]">Poor metabolizer</div>
            </div>
            <div className="absolute bottom-20 left-4 pgx-card px-3 py-2 rounded-lg text-xs font-mono" style={{ animationDelay: "2s" }}>
              <div className="text-danger-glow">Codeine: avoid</div>
              <div className="text-muted-foreground text-[11px]">Will not work as a painkiller</div>
            </div>
            <div className="absolute top-1/2 right-2 pgx-card px-3 py-2 rounded-lg text-xs font-mono" style={{ animationDelay: "1s" }}>
              <div className="text-warn-glow">Warfarin: adjust</div>
              <div className="text-muted-foreground text-[11px]">Lower starting dose</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
