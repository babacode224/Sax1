import { useEffect, useState } from "react";
import { Button } from "./components/ui/button";
import { Link } from "wouter";
import Navigation from "./Navigation";

/**
 * Home Page - Neon Stage Presence Design
 * Hero section with dark background and gold accents
 */

const capture3 = new URL("./Capture3.PNG", import.meta.url).href;
const capture1 = new URL("./Capture.PNG", import.meta.url).href;
const capture2 = new URL("./Capture2.PNG", import.meta.url).href;
const capture5 = new URL("./Capture5.PNG", import.meta.url).href;
const capture4 = new URL("./Capture4.PNG", import.meta.url).href;

const heroSlides = [capture3, capture1, capture2, capture5, capture4];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background hero-spotlight">
      <Navigation />

      <section className="pt-28 pb-16 sm:pt-32 md:pt-40 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-60 pointer-events-none">
          <div className="absolute -top-24 -right-16 w-72 h-72 sm:w-96 sm:h-96 bg-primary/40 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 -left-12 w-72 h-72 sm:w-96 sm:h-96 bg-accent/40 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
            <div className="space-y-8 animate-fade-up">
              <div className="space-y-5">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-foreground/60">
                  Gospel Saxophonist
                </span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl leading-tight">
                  <span className="gradient-text">Modern Worship</span> through the Saxophone
                </h1>
                <p className="text-base sm:text-lg text-foreground/80 leading-relaxed max-w-xl">
                  A contemporary gospel experience blending African heritage with vibrant, immersive performances for worship services, concerts, and special events.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base sm:text-lg px-7 py-4 rounded-full shadow-lg shadow-primary/20">
                    Book an Event
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="border-border/60 text-foreground/90 hover:bg-white/5 font-semibold text-base sm:text-lg px-7 py-4 rounded-full">
                    Explore My Story
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-foreground/70">
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-foreground">10+ Years</span>
                  <span>Live Worship</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-foreground">100+ Events</span>
                  <span>Across Africa</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-foreground">Global</span>
                  <span>Streaming Audience</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 rounded-4xl bg-linear-to-br from-primary/30 via-transparent to-accent/30 blur-2xl"></div>
              <div className="relative glass-card rounded-[28px] p-1 sm:p-2">
                <div className="relative w-full h-65 sm:h-80 md:h-95 rounded-2xl overflow-hidden bg-background/40">
                  {heroSlides.map((slide, index) => (
                    <img
                      key={slide}
                      src={slide}
                      alt="Steve Sax performance"
                      className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-linear-to-t from-background/40 via-transparent to-transparent"></div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 text-xs sm:text-sm text-foreground/70">
                  <span>Performance Highlights</span>
                  <span className="text-primary font-semibold">4s Slideshow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-14 md:py-20 border-t border-border/60">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Worship Services",
                description:
                  "Elevating worship experiences with anointed saxophone ministry.",
              },
              {
                title: "Gospel Concerts",
                description:
                  "Powerful performances blending contemporary gospel with African rhythms.",
              },
              {
                title: "Special Events",
                description:
                  "Perfect musical atmosphere for conferences and celebrations.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-2xl p-6 sm:p-7 space-y-3 animate-fade-up"
              >
                <h3 className="text-xl sm:text-2xl font-semibold">{item.title}</h3>
                <p className="text-sm sm:text-base text-foreground/70">
                  {item.description}
                </p>
                <div className="h-1 w-12 bg-linear-to-r from-primary to-accent rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center space-y-8">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 text-xs uppercase tracking-[0.3em] text-foreground/70">
            Modern Gospel Experience
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
            Ready to Bring the Sound to Your Event?
          </h2>
          <p className="text-base sm:text-lg text-foreground/75 max-w-2xl mx-auto">
            Curated worship sets, soulful live performances, and unforgettable moments for every gathering.
          </p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base sm:text-lg px-8 py-5 rounded-full shadow-lg shadow-primary/25">
              Get In Touch
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/60">
        <div className="container mx-auto px-4 text-center text-foreground/60 text-sm">
          <p>&copy; 2025 Steve Sax. All rights reserved.</p>
          <p className="mt-2">Spreading Hope, Peace, and Faith Through the Saxophone</p>
        </div>
      </footer>
    </div>
  );
}
