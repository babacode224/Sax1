import { useState } from "react";
import Navigation from "./Navigation";
import { toast } from "./components/ui/sonner";

/**
 * Contact Page - Neon Stage Presence Design
 * Booking form for events and inquiries
 */

export default function Contact() {
  const capture5 = new URL("./Capture5.PNG", import.meta.url).href;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    eventType: "worship",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Message sent successfully! I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        eventType: "worship",
      });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background hero-spotlight">
      <Navigation />

      {/* Header */}
      <section className="pt-28 pb-12 sm:pt-32 md:pt-36 border-b border-border/60">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-foreground/60">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl">
              Let’s Create a <span className="gradient-text">Worship Experience</span>
            </h1>
            <p className="text-base sm:text-lg text-foreground/75">
              Book Steve for your next event or share your vision for a vibrant, modern gospel moment.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10">
            <div className="space-y-8 animate-fade-up">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
                  Let’s Connect
                </h2>
                <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                  Whether you're planning a worship service, gospel concert, or special event, I'd love to be part of your celebration. Fill out the form and I'll get back to you soon.
                </p>
              </div>

              <div className="grid gap-4">
                <div>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-foreground/60 mb-2">Email</h3>
                  <a
                    href="mailto:stephenajimo@gmail.com"
                    className="text-foreground/90 hover:text-primary transition-colors"
                  >
                    stephenajimo@gmail.com
                  </a>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-foreground/60 mb-2">WhatsApp</h3>
                  <a
                    href="https://wa.me/2347062619835"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/90 hover:text-primary transition-colors"
                  >
                    +234 706 261 9835
                  </a>
                </div>

                <div>
                  <h3 className="text-sm uppercase tracking-[0.3em] text-foreground/60 mb-4">Follow</h3>
                  <div className="flex gap-4 text-foreground/70">
                    <a
                      href="https://www.youtube.com/@SteveSaxAjimo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                      aria-label="YouTube"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                    <a
                      href="https://web.facebook.com/stephen.ajimo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                      aria-label="Facebook"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.tiktok.com/@stevesaxajimo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                      aria-label="TikTok"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                      </svg>
                    </a>
                    <a
                      href="https://wa.me/2347062619835"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                      aria-label="WhatsApp"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 .5C5.648.5.5 5.648.5 12c0 2.06.538 4.06 1.562 5.84L.5 23.5l5.82-1.53A11.43 11.43 0 0 0 12 23.5c6.352 0 11.5-5.148 11.5-11.5S18.352.5 12 .5Zm0 21a9.5 9.5 0 0 1-4.77-1.29l-.34-.2-3.46.91.92-3.38-.22-.35A9.46 9.46 0 0 1 2.5 12C2.5 6.76 6.76 2.5 12 2.5S21.5 6.76 21.5 12 17.24 21.5 12 21.5Zm5.23-7.14c-.29-.15-1.7-.84-1.96-.94-.26-.1-.45-.15-.64.15-.19.29-.74.94-.91 1.13-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.71-1.61-1.99-.17-.29-.02-.44.13-.59.13-.13.29-.34.44-.51.15-.17.2-.29.29-.48.1-.19.05-.35-.02-.49-.07-.14-.65-1.57-.89-2.15-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.5.08-.77.37-.27.29-1.01.99-1.01 2.41 0 1.42 1.03 2.8 1.17 2.99.14.19 2.02 3.1 4.9 4.35.69.3 1.23.48 1.65.61.69.22 1.31.19 1.81.12.55-.08 1.69-.69 1.93-1.37.24-.68.24-1.25.17-1.37-.07-.12-.26-.19-.55-.34Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-3xl overflow-hidden p-1 sm:p-2">
                <img
                  src={capture5}
                  alt="Steve Sax performing"
                  className="w-full h-64 object-contain bg-background/40 rounded-2xl"
                />
              </div>
            </div>

            <div className="glass-card p-7 sm:p-8 rounded-3xl border border-border/60">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background/70 border border-border/60 rounded-full text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background/70 border border-border/60 rounded-full text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-2"
                  >
                    Your Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+234 706 261 9835"
                    className="w-full px-4 py-3 bg-background/70 border border-border/60 rounded-full text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="eventType"
                    className="block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-2"
                  >
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background/70 border border-border/60 rounded-full text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="worship">Worship Service</option>
                    <option value="concert">Gospel Concert</option>
                    <option value="event">Special Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background/70 border border-border/60 rounded-full text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Event details"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-[0.3em] text-foreground/60 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background/70 border border-border/60 rounded-2xl text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell me about your event..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-semibold py-3 px-4 rounded-full transition-colors shadow-lg shadow-primary/20"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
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
