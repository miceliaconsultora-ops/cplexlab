import { motion } from "motion/react";
import { 
  Gavel, 
  Building2, 
  ShieldAlert, 
  Users2, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Clock,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      title: "Derecho Corporativo",
      description: "Asesoría estratégica empresarial, blindaje comercial y fusiones & adquisiciones de alta complejidad.",
      icon: <Building2 className="w-8 h-8 md:w-10 md:h-10 text-tertiary" />,
    },
    {
      title: "Derecho Civil",
      description: "Protección integral de patrimonios, ejecución de garantías y estructuración contractual sofisticada.",
      icon: <Gavel className="w-8 h-8 md:w-10 md:h-10 text-tertiary" />,
    },
    {
      title: "Derecho Penal Corporativo",
      description: "Defensa técnica rigurosa y compliance penal para directivos y consejos de administración.",
      icon: <ShieldAlert className="w-8 h-8 md:w-10 md:h-10 text-tertiary" />,
    },
    {
      title: "Derecho Laboral Estratégico",
      description: "Gestión de crisis sindicales, desvinculaciones de C-level y negociaciones colectivas.",
      icon: <Users2 className="w-8 h-8 md:w-10 md:h-10 text-tertiary" />,
    }
  ];

  const testimonials = [
    {
      quote: "Su capacidad de reacción ante escenarios de alto riesgo y su aplomo en las salas de negociación son inigualables. Más que asesores legales, son estrategas clave para nuestra mesa directiva.",
      author: "Miguel Arriaga",
      role: "CEO, Technova Solutions",
    },
    {
      quote: "La Dra. Cantero no solo comprende la ley, visualiza el tablero de ajedrez completo. Su anticipación y discreción nos han resguardado en negociaciones excepcionalmente delicadas.",
      author: "Elena Martínez",
      role: "Inversionista Privada",
    }
  ];

  // Configuración de animación para Scroll (Amortiguado/Spring)
  const springFadeIn = {
    initial: { opacity: 0, y: 80 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { type: "spring", stiffness: 45, damping: 20, mass: 1.2 }
  };

  return (
    <div className="bg-surface text-primary bg-noise w-full relative">
      
      {/* Navigation */}
      <nav className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between ${isScrolled ? "top-4 w-[90%] md:w-[60%] max-w-4xl bg-surface/90 backdrop-blur-md shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] py-3 px-6 md:px-8 border border-primary/10 rounded-sm" : "top-0 w-full max-w-7xl bg-transparent py-8 px-6 md:px-12"}`}>
        <div className="flex justify-between items-center w-full">
          <a href="#" className="font-headline text-2xl tracking-tighter text-primary">
            CP <span className="text-tertiary italic font-medium">Lex Lab</span>
          </a>
          
          <div className="hidden md:flex items-center gap-12">
            <a href="#services" className="text-primary hover:text-tertiary transition-colors text-xs font-semibold uppercase tracking-[0.15em]">Especialidad</a>
            <a href="#firm" className="text-primary hover:text-tertiary transition-colors text-xs font-semibold uppercase tracking-[0.15em]">Visión</a>
            <a href="#team" className="text-primary hover:text-tertiary transition-colors text-xs font-semibold uppercase tracking-[0.15em]">Liderazgo</a>
            <button className="bg-primary text-surface px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
              Consultar
            </button>
          </div>

          <button className="md:hidden text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-surface-container-low p-6 flex flex-col gap-6 shadow-xl"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-primary font-headline text-2xl border-b border-surface-container-low pb-2">Especialidad</a>
            <a href="#firm" onClick={() => setMobileMenuOpen(false)} className="text-primary font-headline text-2xl border-b border-surface-container-low pb-2">La Firma</a>
            <a href="#team" onClick={() => setMobileMenuOpen(false)} className="text-primary font-headline text-2xl border-b border-surface-container-low pb-2">Equipo</a>
            <button className="bg-primary text-surface px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] mt-2">
              Solicitar Consulta Privada
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image generated for Classic Law Hero */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-office.png" 
            alt="CP Lex Lab Vintage Office" 
            className="w-full h-full object-cover scale-105"
            style={{ transformOrigin: "center" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/60 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 45, damping: 20, mass: 1, duration: 1 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 border border-primary/10 bg-surface/50 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Más de 15 años resolviendo conflictos de alta tensión</span>
            </div>
            
            <h1 className="font-headline text-6xl md:text-[5.5rem] text-primary leading-[1.05] mb-8 tracking-tight">
              Prestigio. <br />
              <span className="text-tertiary italic font-medium">Sofisticación.</span> <br />
              Rigor.
            </h1>
            <p className="text-secondary text-lg md:text-xl max-w-xl mb-12 font-medium leading-relaxed">
              Defensa estratégica y asesoramiento corporativo para una clientela que exige excelencia absoluta, discreción y resultados impecables.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-primary text-surface px-10 py-5 font-semibold uppercase tracking-[0.2em] text-xs hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-400">
                Iniciar Conversación
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen py-32 flex items-center bg-surface relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.div 
            {...springFadeIn}
            className="mb-20 md:mb-32"
          >
            <span className="text-tertiary font-bold tracking-[0.4em] uppercase text-xs block mb-6">Práctica Jurídica</span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <h2 className="font-headline text-4xl md:text-6xl text-primary max-w-2xl leading-[1.1] tracking-tight">
                Resolución quirúrgica para <span className="italic">dilemas complejos.</span>
              </h2>
              <p className="text-secondary max-w-sm text-lg md:text-right">
                Nuestros especialistas integran agudeza técnica y visión comercial en cada encargo profesional.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 45, damping: 20, mass: 1, delay: index * 0.15 }}
                className="group border-t border-surface-container pt-8 cursor-pointer"
              >
                <div className="flex gap-6 items-start">
                  <div className="mt-1 opacity-70 group-hover:opacity-100 group-hover:-translate-y-1 group-hover:text-primary transition-all duration-300">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="font-headline text-2xl md:text-3xl mb-4 group-hover:text-tertiary transition-colors duration-300 tracking-tight">{service.title}</h3>
                    <p className="text-lg text-secondary leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Firm Vision Section */}
      <section id="firm" className="min-h-screen flex items-center bg-primary text-surface relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            {...springFadeIn}
            className="w-full md:w-5/12"
          >
            <span className="text-tertiary font-bold tracking-[0.4em] uppercase text-[10px] block mb-6">El Manifiesto</span>
            <h2 className="font-headline text-4xl md:text-6xl mb-12 leading-[1.1] tracking-tight">
              Defender intereses, <span className="italic text-surface-container-low font-normal">custodiar confianzas.</span>
            </h2>
            <div className="space-y-8 text-lg text-surface/70 leading-relaxed font-light">
              <p>En el corazón de CP Lex Lab yace una convicción inalterable: la práctica legal moderna exige más que erudición jurídica; requiere intuición estratégica y empatía intelectual hacia los objetivos de nuestros clientes.</p>
              <p>Hemos construido una firma diseñada expresamente para no ser una estructura burocrática, sino un equipo táctico de élite preparado para intervenir con precisión milimétrica donde los intereses de alto nivel se ven amenazados o requieren expansión.</p>
            </div>
          </motion.div>
          
          <div className="w-full md:w-7/12 mt-12 md:mt-0 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 35, damping: 25, mass: 1 }}
              className="relative aspect-[4/5] md:aspect-[4/3] bg-surface-container-low overflow-hidden shadow-2xl"
            >
               {/* Replaced abstract building with generated conference room image */}
               <img 
                src="/conference_room_tribunales.png" 
                alt="Law Firm Conference Room with Tribunales view" 
                className="w-full h-full object-cover mix-blend-multiply opacity-80 scale-105 hover:scale-100 transition-transform duration-1000 grayscale hover:grayscale-0"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="min-h-screen py-32 flex items-center bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
            <div className="w-full md:w-1/2 order-2 md:order-1 relative">
              <motion.div 
                {...springFadeIn}
                className="aspect-[3/4] bg-surface-container relative w-full overflow-hidden flex items-center justify-center p-8 bg-noise"
              >
                    {/* Placeholder for Dra. Cantero */}
                    <div className="absolute inset-0 border border-primary/10 m-4 md:m-8 pointer-events-none"></div>
                    <div className="text-center">
                        <Users2 className="w-16 h-16 text-primary/20 mx-auto mb-4" />
                        <p className="font-headline text-2xl text-primary/40 italic">Fotografía Oficial <br/>Dra. Pamela Cantero</p>
                        <p className="text-xs uppercase tracking-widest mt-4 text-primary/30 font-bold">[ Espacio Reservado ]</p>
                    </div>
              </motion.div>
            </div>
            
            <motion.div 
                {...springFadeIn}
                className="w-full md:w-1/2 order-1 md:order-2"
            >
              <span className="text-tertiary font-bold tracking-[0.4em] uppercase text-xs block mb-8">Socia Fundadora</span>
              <h2 className="font-headline text-5xl md:text-[4rem] text-primary mb-4 tracking-tighter leading-none">Dra. Pamela Cantero</h2>
              
              <div className="mt-12 space-y-8 text-xl text-secondary leading-relaxed font-light">
                <p>Especialista en estructuración corporativa y contingencias complejas. Con una carrera forjada en las direcciones legales del más alto nivel institucional, lidera CP Lex Lab combinando rigor académico con pragmatismo empresarial.</p>
                <p>Su enfoque es directo: analizar con exhaustividad, aconsejar con franqueza insobornable, y litigar con una firmeza que no admite concesiones cuando el patrimonio o el capital reputacional de sus clientes está en juego.</p>
              </div>

              <a href="#contact" className="inline-flex items-center gap-4 mt-12 text-primary font-bold tracking-[0.2em] uppercase text-xs group py-4 border-b border-primary hover:border-tertiary transition-colors">
                Agendar Consulta Privada
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform text-tertiary" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials & Contact (Combined for impact) */}
      <section id="contact" className="min-h-screen py-32 bg-surface-container-low relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                
                {/* Left Side: Proof / Testimonials */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 45, damping: 20, mass: 1 }}
                  className="flex flex-col justify-center"
                >
                    <span className="text-tertiary font-bold tracking-[0.4em] uppercase text-xs block mb-8">El Respaldo</span>
                    <h2 className="font-headline text-4xl md:text-5xl text-primary mb-16 tracking-tight">Criterio comprobado en escenarios críticos.</h2>
                    
                    <div className="space-y-16">
                        {testimonials.map((t, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, type: "spring", stiffness: 45, damping: 20 }}
                            className="relative pl-8 border-l border-primary/20"
                        >
                            <p className="text-xl md:text-2xl text-primary font-headline mb-6 leading-relaxed">"{t.quote}"</p>
                            <div>
                                <p className="font-bold text-primary tracking-wide">{t.author}</p>
                                <p className="text-[10px] text-secondary uppercase tracking-[0.2em] mt-1">{t.role}</p>
                            </div>
                        </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Side: Form */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 40 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1, delay: 0.1 }}
                    className="bg-surface p-10 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-surface-container"
                >
                    <h3 className="font-headline text-3xl mb-2 tracking-tight">Iniciemos el diálogo.</h3>
                    <p className="text-secondary mb-12 text-sm">Garantizamos absoluta y estricta confidencialidad desde el primer acercamiento.</p>
                    
                    <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
                        <div className="relative group">
                            <input 
                                type="text" 
                                id="name"
                                className="peer w-full bg-transparent border-0 border-b border-surface-container-low text-primary focus:ring-0 focus:border-primary transition-all py-3 px-0 placeholder-transparent"
                                placeholder="Nombre Completo"
                            />
                            <label htmlFor="name" className="absolute left-0 -top-5 text-[10px] uppercase tracking-[0.2em] text-secondary font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:top-3 peer-placeholder-shown:font-normal peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold">Solicitante / Empresa</label>
                        </div>
                        <div className="relative group">
                            <input 
                                type="email" 
                                id="email"
                                className="peer w-full bg-transparent border-0 border-b border-surface-container-low text-primary focus:ring-0 focus:border-primary transition-all py-3 px-0 placeholder-transparent"
                                placeholder="Email Corporativo"
                            />
                            <label htmlFor="email" className="absolute left-0 -top-5 text-[10px] uppercase tracking-[0.2em] text-secondary font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:top-3 peer-placeholder-shown:font-normal peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold">Email Institucional</label>
                        </div>
                        <div className="relative group">
                            <textarea 
                                id="message"
                                rows={3}
                                className="peer w-full bg-transparent border-0 border-b border-surface-container-low text-primary focus:ring-0 focus:border-primary transition-all py-3 px-0 placeholder-transparent resize-none"
                                placeholder="Asunto Preliminar"
                            ></textarea>
                            <label htmlFor="message" className="absolute left-0 -top-5 text-[10px] uppercase tracking-[0.2em] text-secondary font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-secondary/50 peer-placeholder-shown:top-3 peer-placeholder-shown:font-normal peer-focus:-top-5 peer-focus:text-[10px] peer-focus:text-primary peer-focus:font-bold">Naturaleza del Asunto</label>
                        </div>
                        <button className="w-full bg-primary text-surface py-5 font-semibold uppercase tracking-[0.2em] text-[11px] hover:bg-primary/90 hover:-translate-y-0.5 transition-all shadow-xl">
                            Solicitar Valoración
                        </button>
                    </form>
                </motion.div>

            </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="bg-primary text-surface py-16 text-center md:text-left">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
                <span className="font-headline text-2xl block tracking-tighter">CP <span className="text-tertiary italic">Lex Lab</span></span>
                <p className="text-[10px] uppercase tracking-[0.3em] text-surface/30 mt-4">Dirección Estratégica Legal</p>
            </div>
            
            <div className="flex gap-8 text-xs font-semibold uppercase tracking-widest text-surface/60">
                <a href="#" className="hover:text-surface transition-colors">Privacidad</a>
                <a href="#" className="hover:text-surface transition-colors">Términos</a>
                <a href="#" className="hover:text-surface transition-colors">LinkedIn</a>
            </div>
            
            <p className="text-[10px] tracking-widest text-surface/40 uppercase">
                © {new Date().getFullYear()} Todos los derechos reservados.
            </p>
        </div>
      </footer>
    </div>
  );
}
