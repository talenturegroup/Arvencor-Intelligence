import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Terminal, Network, Shield, BrainCircuit, Activity, Cpu, Mail } from "lucide-react";
import logoPath from "@assets/ChatGPT_Image_Jun_6,_2026,_11_29_13_PM.png_Logo_1780933263898.png";

const queryClient = new QueryClient();

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-background/80 border-b border-white/5">
      <div className="flex items-center gap-2">
        <a href="#hero" className="transition-opacity hover:opacity-80">
          <img src={logoPath} alt="Arvencor Logo" className="h-10 w-auto object-contain" />
        </a>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <a href="#mission" className="hover:text-foreground transition-colors">Mission</a>
        <a href="#areas" className="hover:text-foreground transition-colors">Areas of Interest</a>
        <a href="#research" className="hover:text-foreground transition-colors">R&D</a>
        <a href="#status" className="hover:text-foreground transition-colors">Status</a>
        <a href="#connect" className="text-primary hover:text-primary/80 transition-colors">Connect</a>
      </div>
    </nav>
  );
}

function Home() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 100]);

  const areas = [
    { title: "Artificial Intelligence", icon: <Cpu className="w-5 h-5" /> },
    { title: "Human-AI Collaboration", icon: <Network className="w-5 h-5" /> },
    { title: "Decision Systems", icon: <Activity className="w-5 h-5" /> },
    { title: "Knowledge Networks", icon: <BrainCircuit className="w-5 h-5" /> },
    { title: "Organizational Intelligence", icon: <Terminal className="w-5 h-5" /> },
    { title: "Trust & Governance", icon: <Shield className="w-5 h-5" /> },
    { title: "Emerging Technologies", icon: <Activity className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
        
        <motion.div 
          className="max-w-4xl z-10"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <motion.div 
            initial={{ opacity: 0, opacity: 0 }} 
            animate={{ opacity: 1, opacity: 1 }} 
            transition={{ duration: 1 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="text-primary font-mono text-sm tracking-widest uppercase">Calibrated. Aligned. Trusted. At Scale.</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight mb-8 leading-[1.1]"
          >
            Researching the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
              Future of <br className="hidden md:block"/> Intelligence Systems
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            Arvencor is an independent research and development company exploring the intersection of artificial intelligence, human decision-making, and complex systems.
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-6 md:left-12 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-24 bg-gradient-to-b from-white/20 to-transparent"></div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-32 px-6 md:px-12 border-t border-white/5 relative">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-sm font-mono text-primary mb-8 tracking-widest uppercase">01 / Mission</h2>
            <p className="text-2xl md:text-4xl font-serif leading-snug text-white/90">
              "We believe the next generation of technology will be defined not only by advances in computation, but by how intelligence is coordinated, applied, and trusted across increasingly complex environments. Our work spans research, experimentation, and the development of novel systems designed to address emerging challenges in an AI-enabled world."
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Areas of Interest */}
      <section id="areas" className="py-32 px-6 md:px-12 border-t border-white/5 bg-secondary/30 relative">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <h2 className="text-sm font-mono text-primary mb-4 tracking-widest uppercase">02 / Areas of Interest</h2>
                <h3 className="text-3xl font-serif mb-6">Core Research Domains</h3>
                <p className="text-muted-foreground">
                  Our theoretical and applied work concentrates on structural domains that define modern intelligence systems.
                </p>
              </div>
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                  {areas.map((area, idx) => (
                    <FadeIn key={idx} delay={idx * 0.1}>
                      <div className="flex items-start gap-4 group">
                        <div className="mt-1 p-3 bg-background border border-white/5 rounded-lg text-primary group-hover:bg-primary/10 group-hover:border-primary/20 transition-colors">
                          {area.icon}
                        </div>
                        <div>
                          <h4 className="text-lg font-medium mb-2">{area.title}</h4>
                          <div className="h-[1px] w-8 bg-white/10 group-hover:w-16 group-hover:bg-primary/50 transition-all duration-300"></div>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Research & Development */}
      <section id="research" className="py-32 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <FadeIn>
            <h2 className="text-sm font-mono text-primary mb-8 tracking-widest uppercase">03 / Research & Development</h2>
            <div className="space-y-8 text-xl md:text-2xl text-muted-foreground leading-relaxed">
              <p>
                We operate at the intersection of technology, systems thinking, and applied research. Our focus is understanding how advances in AI and related technologies are changing the way individuals, organizations, and institutions make decisions and solve problems.
              </p>
              <p>
                Through ongoing research and experimentation, we seek to identify opportunities that may shape the next generation of intelligent systems.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Current Status */}
      <section id="status" className="py-32 px-6 md:px-12 border-t border-white/5 bg-secondary/30 relative">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-4 mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <h2 className="text-sm font-mono text-primary tracking-widest uppercase">04 / Current Status</h2>
            </div>
            
            <div className="bg-background border border-white/5 p-8 md:p-12 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Activity className="w-32 h-32" />
              </div>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed relative z-10">
                Arvencor is presently engaged in research and development activities. We regularly engage with researchers, technologists, operators, academics, and industry practitioners to better understand the challenges and opportunities emerging across the AI ecosystem.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="py-32 px-6 md:px-12 border-t border-white/5 relative">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-sm font-mono text-primary mb-6 tracking-widest uppercase">05 / Connect</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8">Initiate Dialogue</h3>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              We welcome conversations with individuals and organizations working on ambitious problems in technology, intelligence, and complex systems. For research inquiries, partnerships, or general discussions, please contact us.
            </p>
            <a 
              href="mailto:hello@arvencor.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              <Mail className="w-5 h-5" />
              hello@arvencor.com
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-12 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground/60">
        <div>&copy; {new Date().getFullYear()} Arvencor. All rights reserved.</div>
        <div className="font-mono text-xs tracking-widest uppercase">Calibrated. Aligned. Trusted.</div>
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
