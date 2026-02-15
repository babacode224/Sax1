import Navigation from "./Navigation";

/**
 * My Events Page - Neon Stage Presence Design
 * YouTube video viewer for performances and events
 */

interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
}

export default function MyEvents() {
  const capture1 = new URL("./Capture.PNG", import.meta.url).href;
  const capture5 = new URL("./Capture5.PNG", import.meta.url).href;
  const performance5 = new URL("./Performance 5.jpeg", import.meta.url).href;
  const performance6 = new URL("./Performance 6.jpeg", import.meta.url).href;

  const selectedVideo = "dlornL0BxZc";

  const videos: YouTubeVideo[] = [
    {
      id: "UCDjAiANIlJEkVLdFGpSVjqA",
      title: "Steve Sax Channel",
      description: "Watch all performances and events from Steve Sax",
    },
  ];

  return (
    <div className="min-h-screen bg-background hero-spotlight">
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-32 md:pt-36 border-b border-border/60">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-foreground/60">
              Events
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl">
              Performances <span className="gradient-text">On Demand</span>
            </h1>
            <p className="text-base sm:text-lg text-foreground/75">
              Watch live performances and special events with a modern worship vibe.
            </p>
          </div>
        </div>
      </section>

      {/* Video Player */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
            <div className="space-y-6">
              <div className="relative w-full glass-card rounded-3xl overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=0&rel=0&modestbranding=1`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
                  Live Performance
                </h2>
                <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                  {videos[0].description}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-card p-6 rounded-3xl border border-border/60">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  About My Events
                </h3>
                <div className="space-y-4 text-foreground/70 text-sm">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-white shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1C5.9 1 1 5.9 1 12s4.9 11 11 11 11-4.9 11-11S18.1 1 12 1m0 20c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9-4.03 9-9 9m3.5-9c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5m-7 0c.83 0 1.5-.67 1.5-1.5S9.33 9 8.5 9 7 9.67 7 10.5 7.67 12 8.5 12m3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                    </svg>
                    <div>
                      <h4 className="font-bold text-foreground mb-2">Worship Services</h4>
                      <p className="text-sm">
                        Elevating worship experiences with anointed saxophone ministry that creates an atmosphere for divine encounter.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-white shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9m0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7m0-12c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z"/>
                    </svg>
                    <div>
                      <h4 className="font-bold text-foreground mb-2">Gospel Concerts</h4>
                      <p className="text-sm">
                        Powerful performances that blend contemporary gospel with African rhythms, delivering messages of hope and faith.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-white shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5.04-6.71l-2.75 3.54-1.3-1.54c-.3-.36-.77-.36-1.07 0-.3.36-.3.95 0 1.31l1.83 2.17c.3.36.77.36 1.07 0 .3-.36 3.29-4.03 3.29-4.03.3-.36.3-.95 0-1.31-.3-.35-.76-.35-1.07 0z"/>
                    </svg>
                    <div>
                      <h4 className="font-bold text-foreground mb-2">Special Events</h4>
                      <p className="text-sm">
                        From conferences to celebrations, bringing the perfect musical atmosphere that enhances your event.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-linear-to-br from-primary/20 to-accent/20 p-6 rounded-3xl border border-primary/30">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Subscribe for Updates
                </h3>
                <p className="text-sm text-foreground/80 mb-4">
                  Don't miss any upcoming performances and events.
                </p>
                <a
                  href="https://www.youtube.com/@SteveSaxAjimo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 px-4 rounded-full transition-colors w-full text-center shadow-lg shadow-primary/20"
                >
                  Subscribe on YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 border-t border-border/60">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-10">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-foreground/60">
              Highlights
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">
              Performance Highlights
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => {
              const images = [
                capture1,
                "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/ysIfKtTDnctTqTJv.PNG",
                capture5,
                "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/LoaBOeFLSjfJCxAK.PNG",
                performance5,
                performance6,
              ];
              return (
                <div
                  key={i}
                  className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow glass-card"
                >
                  <img
                    src={images[i - 1]}
                    alt={`Performance ${i}`}
                    className="w-full h-64 object-contain bg-background/40 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              );
            })}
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
