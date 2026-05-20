import Image from "next/image";

const COLORS: { token: string; hex: string; use: string }[] = [
  { token: "paper", hex: "#f4f1ec", use: "Page background" },
  { token: "paper-tint", hex: "#efebe3", use: "UI chrome" },
  { token: "ink", hex: "#0f172a", use: "Headings" },
  { token: "ink-soft", hex: "#1a202c", use: "Body default" },
  { token: "ink-mute", hex: "#475569", use: "Secondary body" },
  { token: "ink-faint", hex: "#64748b", use: "Captions, meta" },
  { token: "ink-ghost", hex: "#94a3b8", use: "Tick marks, mono" },
  { token: "rule", hex: "#cbd5e1", use: "Borders, dividers" },
  { token: "cobalt", hex: "#0f3bd6", use: "Brand accent" },
  { token: "cobalt-soft", hex: "#3b82f6", use: "Interactive" },
  { token: "cobalt-haze", hex: "#dbe4f7", use: "Hero halos" },
  { token: "terracotta", hex: "#e07a3c", use: "Second accent (sparingly)" },
];

const TYPE_SAMPLES: { role: string; cls: string; sample: string; meta: string }[] = [
  { role: "Display H1", cls: "font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight text-[#0f172a]", sample: "Una publicación cívica.", meta: "Playfair Display · 72px" },
  { role: "Section H2", cls: "font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight text-[#0f172a]", sample: "Tu mapa de actores y temas.", meta: "Playfair Display · 48px" },
  { role: "Body lede", cls: "text-lg leading-relaxed text-[#475569]", sample: "Crea proyectos para seguir a las personas, organizaciones y temas que te importan.", meta: "Inter · 18px · 1.6" },
  { role: "Kicker", cls: "font-mono text-[10px] tracking-[0.3em] uppercase text-[#0f3bd6]", sample: "01 — Proyectos", meta: "ui-monospace · 10px · 0.3em" },
  { role: "Caption", cls: "text-xs text-[#64748b]", sample: "Datos al 19 de mayo, 2026.", meta: "Inter · 12px" },
];

const SECTION_ID = {
  identity: "identity",
  color: "color",
  type: "type",
  motifs: "motifs",
  components: "components",
  imagery: "imagery",
} as const;

export default function PreviewPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ec] text-[#1a202c]">
      <Header />
      <Hero />
      <Section number="01" kicker="Identity" id={SECTION_ID.identity} title={<>Editorial <em className="italic text-[#0f3bd6]">newspaper</em>, civic substance.</>}>
        <p className="text-lg leading-relaxed text-[#475569] max-w-xl mb-6">
          Restrained, Mexican, substantive. The page should feel like something a serious reader respects — not a SaaS dashboard.
        </p>
        <DontsList />
      </Section>

      <Section number="02" kicker="Color" id={SECTION_ID.color} title={<>One paper, one ink, one <em className="italic text-[#0f3bd6]">cobalt</em>.</>}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-black/10 border border-black/10">
          {COLORS.map((c) => (
            <div key={c.token} className="bg-white p-4 flex flex-col gap-2">
              <div className="h-16 border border-black/10" style={{ background: c.hex }} />
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0f3bd6]">{c.token}</div>
                <div className="font-mono text-xs text-[#0f172a]">{c.hex}</div>
                <div className="text-xs text-[#64748b] mt-1">{c.use}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section number="03" kicker="Typography" id={SECTION_ID.type} title={<>Serif for <em className="italic text-[#0f3bd6]">weight</em>, sans for everything else.</>}>
        <div className="border-t border-black/10">
          {TYPE_SAMPLES.map((t) => (
            <div key={t.role} className="grid grid-cols-12 gap-6 py-8 border-b border-black/10 items-baseline">
              <div className="col-span-12 md:col-span-3">
                <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#0f3bd6]">{t.role}</div>
                <div className="text-xs text-[#94a3b8] font-mono mt-1">{t.meta}</div>
              </div>
              <div className={`col-span-12 md:col-span-9 ${t.cls}`}>{t.sample}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section number="04" kicker="Motifs" id={SECTION_ID.motifs} title={<>Architectural <em className="italic text-[#0f3bd6]">notation</em>.</>}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MotifCard title="Grid paper" caption="44px square grid · rgba(15,23,42,0.04)">
            <div className="grid-paper absolute inset-0" />
          </MotifCard>
          <MotifCard title="Plus marks" caption="Registration crosses · staggered blink">
            <div className="absolute inset-0">
              <PlusMark style={{ top: "20%", left: "20%" }} delay="0s" />
              <PlusMark style={{ top: "65%", left: "40%" }} delay="0.8s" />
              <PlusMark style={{ top: "30%", left: "70%" }} delay="1.6s" />
              <PlusMark style={{ top: "75%", left: "80%" }} delay="2.4s" />
            </div>
          </MotifCard>
          <MotifCard title="Accent squares" caption="Cobalt + terracotta, paired">
            <div className="absolute inset-0">
              <div className="absolute w-6 h-6 bg-[#0f3bd6]" style={{ top: "30%", left: "32%" }} />
              <div className="absolute w-5 h-5 bg-[#e07a3c]" style={{ top: "55%", left: "60%" }} />
            </div>
          </MotifCard>
          <MotifCard title="Month timeline" caption="Mono ruler · cobalt marker">
            <div className="absolute inset-x-4 bottom-4 flex justify-between text-[10px] font-mono tracking-widest text-[#94a3b8]">
              {["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"].map((m, i) => (
                <span key={m} className="relative">
                  {m}
                  {i === 4 && <span className="absolute left-1/2 -translate-x-1/2 -top-3 w-1.5 h-1.5 rounded-full bg-[#0f3bd6]" />}
                </span>
              ))}
            </div>
          </MotifCard>
        </div>
      </Section>

      <Section number="05" kicker="Components" id={SECTION_ID.components} title={<>Browser frames, stat columns, <em className="italic text-[#0f3bd6]">live</em> indicators.</>}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <BrowserFrameDemo />
          <StatColumnDemo />
        </div>
      </Section>

      <Section number="06" kicker="Imagery" id={SECTION_ID.imagery} title={<>Two registers: <em className="italic text-[#0f3bd6]">graphite</em> and ink.</>}>
        <p className="text-lg leading-relaxed text-[#475569] max-w-2xl mb-10">
          Register A: hand-drawn pencil renderings of Mexican civic landmarks. Register B: bold ink editorial illustration for atproto and federation pages. Don&apos;t mix them.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <ImageTile src="/images/palacio.png" caption="Palacio Nacional · Register A" />
          <ImageTile src="/images/angel.png" caption="Ángel de la Independencia · Register A" />
          <ImageTile src="/images/chichen.png" caption="Chichén Itzá · Register A" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ImageTile src="/images/goose.webp" caption="Goose pilgrim · Register B" />
          <div className="md:col-span-2 bg-white border border-black/10 p-6 text-sm font-mono leading-relaxed text-[#475569] whitespace-pre-wrap">
{`A detailed hand-drawn graphite pencil sketch of {SUBJECT —
a Mexican civic landmark}. Architectural precision, light
cross-hatching, restrained tonal shading, monochromatic grey
on white background. Transparent / pure white background.
Subject centered with generous negative space. Subtle warm
sepia tint. Small registration marks (cobalt blue and
terracotta orange squares, ~8px) scattered sparsely in the
negative space. Editorial, civic, serious — like a 19th-century
engraving redrawn for a newspaper. No color in the subject
itself. No people. No text.`}
            <div className="mt-4 font-mono text-[10px] tracking-[0.25em] uppercase text-[#0f3bd6]">Register A · LLM prompt</div>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}

// ───────────────────────────────────────────────────────────────────

function Header() {
  return (
    <header className="border-b border-black/5 px-6 lg:px-12 py-6">
      <div className="max-w-7xl mx-auto flex items-baseline justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-2xl text-[#0f172a] tracking-tight">transparencia<span className="text-[#0f3bd6]">-design</span></span>
          <span className="hidden md:inline font-mono text-[10px] tracking-[0.25em] uppercase text-[#94a3b8]">v0.1</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 font-mono text-[10px] tracking-[0.25em] uppercase text-[#475569]">
          <a href="#identity" className="hover:text-[#0f3bd6]">01 Identity</a>
          <a href="#color" className="hover:text-[#0f3bd6]">02 Color</a>
          <a href="#type" className="hover:text-[#0f3bd6]">03 Type</a>
          <a href="#motifs" className="hover:text-[#0f3bd6]">04 Motifs</a>
          <a href="#components" className="hover:text-[#0f3bd6]">05 Components</a>
          <a href="#imagery" className="hover:text-[#0f3bd6]">06 Imagery</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative px-6 lg:px-12 py-24 lg:py-32 border-b border-black/5 overflow-hidden">
      <div className="grid-paper absolute inset-0 opacity-60" />
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#0f3bd6] mb-5">
            00 — Design system
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-[#0f172a] leading-[1.02] tracking-tight mb-6">
            A single <em className="italic text-[#0f3bd6]">design.md</em>,<br />
            one cobalt accent,<br />
            no neon.
          </h1>
          <p className="text-lg leading-relaxed text-[#475569] max-w-xl mb-8">
            The TransparencIA design system as a markdown spec plus a live preview. Drop it into any project and your AI tooling stays on brand.
          </p>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.25em] uppercase">
            <a href="#color" className="text-[#0f3bd6] border-b border-[#0f3bd6] pb-1 inline-flex items-center gap-2 hover:gap-3 transition-all">Read the spec →</a>
            <a href="https://github.com/TransparencIA-MX/transparencia-design" className="text-[#475569] hover:text-[#0f3bd6]">GitHub →</a>
          </div>
        </div>
        <div className="lg:col-span-5 relative aspect-square">
          <Image src="/images/palacio.png" alt="Palacio Nacional" fill className="object-contain" priority sizes="(max-width: 1024px) 100vw, 40vw" />
          <PlusMark style={{ top: "12%", left: "10%" }} delay="0s" />
          <PlusMark style={{ top: "40%", right: "8%" }} delay="1s" />
          <PlusMark style={{ bottom: "20%", left: "20%" }} delay="2s" />
          <div className="absolute w-5 h-5 bg-[#0f3bd6]" style={{ top: "30%", left: "55%" }} />
          <div className="absolute w-4 h-4 bg-[#e07a3c]" style={{ bottom: "28%", right: "20%" }} />
        </div>
      </div>
    </section>
  );
}

function Section({
  number,
  kicker,
  title,
  id,
  children,
}: {
  number: string;
  kicker: string;
  title: React.ReactNode;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-black/5 py-24 lg:py-32 px-6 lg:px-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#0f3bd6] mb-5">
          {number} — {kicker}
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-[#0f172a] leading-[1.05] tracking-tight mb-10 max-w-3xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function DontsList() {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 max-w-3xl">
      {[
        "Stock-photo people or 3D blobs",
        "Neon gradients, glassmorphism",
        "Centered long body text",
        '"Platform" where "publication" fits',
        "Emoji in product surfaces",
        "Drop shadows beyond a soft ambient lift",
      ].map((d) => (
        <li key={d} className="flex items-start gap-3 text-[#475569] text-sm">
          <span className="text-[#e07a3c] font-mono mt-0.5">×</span>
          <span>{d}</span>
        </li>
      ))}
    </ul>
  );
}

function PlusMark({ style, delay }: { style?: React.CSSProperties; delay?: string }) {
  return (
    <svg
      className="absolute anim-blink"
      style={{ ...style, animationDelay: delay }}
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      stroke="rgba(15,23,42,0.25)"
      strokeWidth="1"
    >
      <path d="M5 0v10M0 5h10" />
    </svg>
  );
}

function MotifCard({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-black/10">
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
      <div className="px-4 py-3 border-t border-black/10">
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0f3bd6]">{title}</div>
        <div className="text-xs text-[#64748b] mt-1">{caption}</div>
      </div>
    </div>
  );
}

function BrowserFrameDemo() {
  return (
    <div className="bg-white border border-black/10 shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)] overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#efebe3] border-b border-black/5">
        <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
        <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
        <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
        <div className="flex-1 mx-8">
          <div className="bg-white rounded-md px-3 py-1 text-[10px] tracking-widest font-mono text-[#94a3b8] text-center border border-black/5">
            transparencia.mx/app/analisis/proyectos
          </div>
        </div>
      </div>
      <div className="aspect-[16/10] bg-[#0f172a] relative">
        <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-sm border border-black/5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)] px-4 py-3">
          <div className="text-[10px] tracking-[0.2em] uppercase text-[#0f3bd6] font-semibold mb-1">
            Noticias hoy
          </div>
          <div className="text-2xl font-serif tracking-tight text-[#0f172a]">12,486</div>
          <div className="inline-flex items-center gap-1.5 mt-2 text-[10px] tracking-widest uppercase text-[#0f3bd6]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0f3bd6] animate-pulse" />
            Tiempo real
          </div>
        </div>
      </div>
      <div className="px-4 py-3 border-t border-black/10 bg-[#efebe3]">
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0f3bd6]">Browser frame · live KPI overlay</div>
      </div>
    </div>
  );
}

function StatColumnDemo() {
  const stats = [
    { value: "12,486", label: "Noticias", caption: "Artículos indexados en las últimas 24 horas.", rate: "521 / hr" },
    { value: "3,201", label: "Actores", caption: "Personas y organizaciones rastreadas.", rate: "" },
    { value: "847", label: "Proyectos", caption: "Mapas de actores construidos por la comunidad.", rate: "" },
  ];
  return (
    <div className="bg-white border border-black/10 p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-[#0f3bd6] mb-3">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M7 8h10M7 12h10M7 16h6" /></svg>
            </div>
            <div className="font-serif text-4xl text-[#0f172a] mb-1 tracking-tight">{s.value}</div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#0f3bd6] mb-2">{s.label}</div>
            <div className="text-xs text-[#64748b] leading-snug max-w-[180px]">{s.caption}</div>
            {s.rate && (
              <div className="inline-flex items-center gap-1.5 mt-2 text-[10px] tracking-widest uppercase text-[#0f3bd6]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f3bd6] animate-pulse" />
                {s.rate}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-black/10 font-mono text-[10px] tracking-[0.2em] uppercase text-[#0f3bd6]">Stat column · 3-up</div>
    </div>
  );
}

function ImageTile({ src, caption }: { src: string; caption: string }) {
  return (
    <figure className="bg-white border border-black/10">
      <div className="relative aspect-[4/5]">
        <Image src={src} alt={caption} fill className="object-contain p-6" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <figcaption className="px-4 py-3 border-t border-black/10 font-mono text-[10px] tracking-[0.2em] uppercase text-[#0f3bd6]">
        {caption}
      </figcaption>
    </figure>
  );
}

function Footer() {
  return (
    <footer className="border-t border-black/5 px-6 lg:px-12 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-baseline justify-between gap-4">
        <div>
          <div className="font-serif text-xl text-[#0f172a]">transparencia<span className="text-[#0f3bd6]">-design</span></div>
          <div className="text-xs text-[#64748b] mt-1">MIT · Maintained by TransparencIA.</div>
        </div>
        <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#475569]">
          <code className="bg-white border border-black/10 px-3 py-1.5">npx transparencia-design init</code>
        </div>
      </div>
    </footer>
  );
}
