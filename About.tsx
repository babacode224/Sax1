import Navigation from "./Navigation";

/**
 * About Page - Neon Stage Presence Design
 */

export default function About() {
  const capture3 = new URL("./Capture3.PNG", import.meta.url).href;

  return (
    <div className="min-h-screen bg-background hero-spotlight">
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-32 md:pt-36 border-b border-border/60">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-foreground/60">
              About
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl">
              <span className="gradient-text">Steve Sax</span> and the Sound of Worship
            </h1>
            <p className="text-base sm:text-lg text-foreground/75">
              A modern gospel musician shaping worship moments with soulful saxophone melodies, bold arrangements, and a heart for ministry.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-start">
            <div className="order-2 lg:order-1 glass-card rounded-3xl p-1 sm:p-2">
              <img
                src={capture3}
                alt="Steve Sax"
                className="w-full rounded-2xl object-contain bg-background/40 h-[320px] sm:h-[380px] md:h-[420px]"
              />
              <div className="mt-5 flex items-center justify-between text-sm text-foreground/70">
                <span>Ministry in Motion</span>
                <span className="text-primary font-semibold">Live Worship</span>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6 animate-fade-up">
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                Steve Sax is a professional African gospel saxophonist dedicated to spreading hope, peace, and faith through the soulful sounds of the saxophone. His music beautifully blends African cultural warmth with contemporary gospel, creating an uplifting experience that touches hearts and transforms lives.
              </p>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                Called to ministry through music, Steve's performances are more than concerts—they are worship experiences where the saxophone becomes a vessel for divine expression. His passion for Christ and commitment to excellence have made him a sought-after musician for worship services, gospel concerts, and special events across the continent and beyond.
              </p>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                With deep roots in African heritage and a heart for worship, Steve brings a unique sound that resonates with authenticity, spirituality, and musical excellence.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                {[
                  "Worship Services",
                  "Gospel Concerts",
                  "Special Events",
                ].map((item) => (
                  <div key={item} className="glass-card rounded-2xl p-4 text-center text-sm text-foreground/70">
                    <p className="text-foreground font-semibold">{item}</p>
                    <p className="mt-2">Curated worship moments.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/60">
        <div className="container mx-auto px-4 text-center text-foreground/60 text-sm">
          <p>&copy; 2025 Steve Sax. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
