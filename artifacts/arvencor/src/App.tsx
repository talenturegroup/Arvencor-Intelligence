import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion } from "framer-motion";
import { useState } from "react";
const queryClient = new QueryClient();

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 0.61, 0.36, 1] },
  }),
};

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  function handleChange(e: { target: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement }) {
    setForm(f => ({ ...f, [(e.target as HTMLInputElement).name]: (e.target as HTMLInputElement).value }));
  }

  async function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 900));
    setStatus("sent");
  }

  const inputClass = "w-full bg-white/[0.04] border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-primary/60 focus:bg-white/[0.06] transition-colors";

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-3 py-8" data-testid="status-form-sent">
        <div className="w-2 h-2 rounded-full bg-primary" />
        <p className="text-white/70 text-base">Message received. We'll be in touch.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" data-testid="form-contact">
      <div className="grid grid-cols-2 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Name"
          className={inputClass}
          data-testid="input-name"
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="Email"
          className={inputClass}
          data-testid="input-email"
        />
      </div>
      <select
        name="subject"
        value={form.subject}
        onChange={handleChange}
        required
        className={`${inputClass} ${!form.subject ? "text-white/25" : "text-white"}`}
        data-testid="select-subject"
      >
        <option value="" disabled>Topic</option>
        <option value="research">Research Inquiry</option>
        <option value="partnership">Partnership</option>
        <option value="general">General Discussion</option>
        <option value="other">Other</option>
      </select>
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        required
        rows={5}
        placeholder="Your message"
        className={`${inputClass} resize-none`}
        data-testid="input-message"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start px-7 py-3 bg-primary text-background text-[13px] font-semibold tracking-wide rounded-sm hover:bg-primary/85 disabled:opacity-50 transition-colors"
        data-testid="button-submit"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

const AREAS = [
  "Artificial Intelligence",
  "Human-AI Collaboration",
  "Decision Systems",
  "Knowledge Networks",
  "Organizational Intelligence",
  "Trust & Governance",
  "Emerging Technologies",
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── Nav ── */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-8 md:px-16 h-16 border-b border-white/5 bg-background/70 backdrop-blur-md">
        <a href="#hero" data-testid="link-nav-home" className="text-sm font-semibold tracking-[0.2em] text-white/90 hover:text-white transition-colors uppercase">
          Arvencor
        </a>
        <div className="hidden md:flex items-center gap-8 text-[13px] tracking-wide text-white/40 font-medium">
          <a href="#about"   className="hover:text-white/80 transition-colors">About</a>
          <a href="#areas"   className="hover:text-white/80 transition-colors">Research</a>
          <a href="#connect" className="hover:text-white transition-colors text-white/70">Connect</a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" className="flex flex-col items-center justify-center text-center min-h-screen px-6 pt-16 -mt-8">

        <motion.h1
          custom={0.45}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.15] max-w-3xl mb-6"
        >
          Researching the Future of<br className="hidden md:block" /> Intelligence Systems
        </motion.h1>

        <motion.p
          custom={0.6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-sm text-white/50 leading-relaxed"
        >
          <span className="md:block">An independent R&amp;D company exploring the intersection of</span>
          <span className="md:block">artificial intelligence, human decision-making, and complex systems.</span>
        </motion.p>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </section>

      {/* ── About / Mission ── */}
      <section id="about" className="py-28 px-6 md:px-16 border-t border-white/5">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-[11px] tracking-[0.25em] text-primary uppercase font-mono block mb-6">Mission</span>
          <p className="text-xl md:text-2xl text-white/80 leading-relaxed">
            We believe the next generation of technology will be defined not only by advances in
            computation, but by how intelligence is coordinated, applied, and trusted across
            increasingly complex environments. Our work spans research, experimentation, and the
            development of novel systems designed to address emerging challenges in an AI-enabled world.
          </p>
        </motion.div>
      </section>

      {/* ── Areas of Interest ── */}
      <section id="areas" className="py-28 px-6 md:px-16 border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-14"
          >
            <span className="text-[11px] tracking-[0.25em] text-primary uppercase font-mono block mb-4">Areas of Interest</span>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Core Research Domains</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-xl overflow-hidden">
            {AREAS.map((area, i) => (
              <motion.div
                key={area}
                custom={i * 0.06}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="bg-background px-6 py-5 hover:bg-white/[0.04] transition-colors cursor-default"
                data-testid={`card-area-${i}`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary mb-3 opacity-70" />
                <p className="text-[15px] font-medium text-white/80 leading-snug">{area}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── R&D ── */}
      <section id="rd" className="py-28 px-6 md:px-16 border-t border-white/5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="text-[11px] tracking-[0.25em] text-primary uppercase font-mono block mb-4">Research &amp; Development</span>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug">
              Operating at the intersection of technology and systems thinking
            </h2>
          </motion.div>
          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-white/55 text-base md:text-[17px] leading-relaxed space-y-4"
          >
            <p>
              Our focus is understanding how advances in AI and related technologies are changing
              the way individuals, organizations, and institutions make decisions and solve problems.
            </p>
            <p>
              Through ongoing research and experimentation, we seek to identify opportunities that
              may shape the next generation of intelligent systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Current Status ── */}
      <section id="status" className="py-20 px-6 md:px-16 border-t border-white/5 bg-white/[0.02]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-3xl mx-auto flex gap-5 items-start"
        >
          <div className="mt-1.5 shrink-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
          </div>
          <div>
            <span className="text-[11px] tracking-[0.25em] text-primary uppercase font-mono block mb-3">Current Status</span>
            <p className="text-base md:text-lg text-white/60 leading-relaxed">
              Arvencor is presently engaged in research and development activities. We regularly
              engage with researchers, technologists, operators, academics, and industry practitioners
              to better understand the challenges and opportunities emerging across the AI ecosystem.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── Connect ── */}
      <section id="connect" className="py-28 px-6 md:px-16 border-t border-white/5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">

          {/* Left — intro */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="text-[11px] tracking-[0.25em] text-primary uppercase font-mono block mb-4">Connect</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">Let's talk</h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              We welcome conversations with individuals and organizations working on ambitious
              problems in technology, intelligence, and complex systems. For research inquiries,
              partnerships, or general discussions, reach out below or email us directly.
            </p>
            <a
              href="mailto:hello@arvencor.com"
              data-testid="link-contact-email"
              className="text-sm text-primary hover:text-primary/75 transition-colors font-mono"
            >
              hello@arvencor.com
            </a>
          </motion.div>

          {/* Right — form */}
          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <ContactForm />
          </motion.div>

        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-8 md:px-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-white/20">
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-white/20">Arvencor</span>
        <span>&copy; {new Date().getFullYear()} Arvencor. All rights reserved.</span>
      </footer>

    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
