import Navigation from "./Navigation";

/**
 * Blog Page - Neon Stage Presence Design
 */

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export default function Blog() {
  const capture3 = new URL("./Capture3.PNG", import.meta.url).href;
  const capture1 = new URL("./Capture.PNG", import.meta.url).href;

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "The Power of Gospel Music in Worship",
      excerpt:
        "Exploring how gospel music, particularly the saxophone, can elevate spiritual experiences and create deeper connections with faith.",
      date: "February 2025",
      image: capture3,
    },
    {
      id: 2,
      title: "African Heritage in Contemporary Gospel",
      excerpt:
        "Blending traditional African rhythms with modern gospel sounds creates a unique musical experience that honors our roots.",
      date: "January 2025",
      image: capture1,
    },
    {
      id: 3,
      title: "The Saxophone as a Ministry Tool",
      excerpt:
        "Understanding how instrumental music can convey messages of hope, peace, and faith without words.",
      date: "December 2024",
      image: "https://files.manuscdn.com/user_upload_by_module/session_file/99139822/ysIfKtTDnctTqTJv.PNG",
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
              Blog
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl">
              Faith, Music, <span className="gradient-text">and Ministry</span>
            </h1>
            <p className="text-base sm:text-lg text-foreground/75">
              Stories, insights, and reflections from live performances, worship moments, and creative ministry.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="glass-card rounded-2xl overflow-hidden border border-border/60 hover:border-primary/70 transition-colors group cursor-pointer animate-fade-up"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-transparent opacity-60"></div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs text-foreground/60 uppercase tracking-[0.25em]">
                    {post.date}
                  </p>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="inline-flex items-center gap-2 text-primary font-semibold text-sm">
                    Read More
                    <span className="text-accent">→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 border-t border-border/60">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8 glass-card rounded-3xl p-8 sm:p-10">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">
              Stay Updated
            </h2>
            <p className="text-base sm:text-lg text-foreground/80">
              Subscribe to get the latest blog posts, performance updates, and ministry news delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background/70 border border-border/60 rounded-full text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-3 rounded-full transition-colors shadow-lg shadow-primary/20"
              >
                Subscribe
              </button>
            </form>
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
