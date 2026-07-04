import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Scissors, Sparkles, Palette, Droplet, Wind, Flower2, User,
  Crown, Star, Phone, MapPin, Clock, Menu, X, ChevronDown,
  ShieldCheck, Award, Leaf, Cpu, Instagram, Facebook, Youtube,
  Check, ArrowRight, Mail,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import cta from "@/assets/cta.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";

export const Route = createFileRoute("/")({ component: HomePage });

const BUSINESS_NAME = "Genesis Salon";
const PHONE = "03355159900";
const PHONE_TEL = "+923355159900";
const ADDRESS = "Plot Y-13 Chaudhry plaza First Floor Bhittai Road, markaz, F 7 Markaz F-7, Islamabad, Pakistan";
const REVIEW_COUNT = 160;
const MAPS_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] as const } },
};

function useCounter(target: number, start: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return n;
}

function HomePage() {
  return (
    <div className="bg-background text-foreground overflow-x-clip">
      <Nav />
      <Hero />
      <Trust />
      <Services />
      <WhyUs />
      <Gallery />
      <Reviews />
      <About />
      <CtaBanner />
      <Contact />
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const items = [
    ["Home", "#home"], ["Services", "#services"], ["Gallery", "#gallery"],
    ["Reviews", "#reviews"], ["About", "#about"], ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-luxe flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="grid size-10 place-items-center rounded-sm border border-gold/60 text-gold">
            <Scissors className="size-4" />
          </span>
          <span className="font-display text-xl text-white tracking-wide">
            Genesis <span className="text-gold italic">Salon</span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-9">
          {items.map(([label, href]) => (
            <a key={label} href={href}
              className="relative text-sm text-white/80 hover:text-white transition-colors after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <a href="#contact" className="btn-gold" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}>
            Book Appointment
          </a>
        </div>
        <button onClick={() => setOpen(v => !v)} className="lg:hidden text-white p-2" aria-label="Menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="container-luxe py-6 flex flex-col gap-4">
              {items.map(([label, href]) => (
                <a key={label} href={href} onClick={() => setOpen(false)}
                   className="text-white/90 py-2 border-b border-white/5">{label}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-2">Book Appointment</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative isolate min-h-screen flex items-center overflow-hidden bg-ink">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <img src={hero} alt="Genesis Salon luxury salon interior" width={1920} height={1280} className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/55 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
      </motion.div>

      <div className="container-luxe pt-32 pb-24 grid lg:grid-cols-12 gap-10 items-center relative">
        <motion.div style={{ opacity }} className="lg:col-span-7 text-white">
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="flex items-center gap-3 mb-6">
            <span className="gold-line" />
            <span className="eyebrow">Islamabad · F-7 Markaz</span>
          </motion.div>
          <motion.h1
            initial="hidden" animate="show" variants={fadeUp}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] text-balance"
          >
            Where <span className="italic text-gold">Style</span> Meets<br />
            Confidence.
          </motion.h1>
          <motion.p
            initial="hidden" animate="show" variants={{ ...fadeUp, show: { ...fadeUp.show, transition: { duration: 0.9, delay: 0.15 } } }}
            className="mt-7 max-w-xl text-lg text-white/75 leading-relaxed"
          >
            Experience premium haircuts, styling, grooming and beauty services
            delivered by seasoned professionals — for men, women and every occasion.
          </motion.p>
          <motion.div
            initial="hidden" animate="show" variants={{ ...fadeUp, show: { ...fadeUp.show, transition: { duration: 0.9, delay: 0.3 } } }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#contact" className="btn-gold" style={{ background: "var(--color-gold)", color: "#111", borderColor: "var(--color-gold)" }}>
              Book Appointment <ArrowRight className="size-4" />
            </a>
            <a href={`tel:${PHONE_TEL}`} className="btn-outline-gold">
              <Phone className="size-4" /> Call Now
            </a>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-4">
          <FloatingCard delay={0.4} icon={<Star className="size-5 text-gold" />} title="4.7" sub="Google Rating" />
          <FloatingCard delay={0.55} icon={<User className="size-5 text-gold" />} title={`${REVIEW_COUNT}+`} sub="Happy Clients" offset />
          <FloatingCard delay={0.7} icon={<Award className="size-5 text-gold" />} title="Pro" sub="Stylists" offset />
          <FloatingCard delay={0.85} icon={<Cpu className="size-5 text-gold" />} title="Modern" sub="Equipment" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDown className="size-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function FloatingCard({ icon, title, sub, offset, delay }: { icon: React.ReactNode; title: string; sub: string; offset?: boolean; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className={`glass-card p-5 text-white ${offset ? "mt-8" : ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="size-9 grid place-items-center rounded-sm bg-white/5 border border-white/10">{icon}</div>
      </div>
      <div className="mt-4 font-display text-3xl">{title}</div>
      <div className="text-xs uppercase tracking-[0.2em] text-white/60 mt-1">{sub}</div>
    </motion.div>
  );
}

/* ---------------- TRUST ---------------- */
function Trust() {
  const items = [
    { icon: Award, title: "Professional Stylists", desc: "A team trained in the latest global techniques." },
    { icon: Leaf, title: "Premium Products", desc: "Curated brands that respect your hair and skin." },
    { icon: Cpu, title: "Modern Equipment", desc: "Precision tools and studio-grade stations." },
    { icon: ShieldCheck, title: "Clean & Hygienic", desc: "Sterilised, sanitised, and studio-fresh always." },
  ];
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-luxe grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="group relative p-8 bg-background border border-border rounded-sm hover:border-gold/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-luxe)]"
          >
            <div className="size-14 grid place-items-center rounded-sm bg-ink text-gold group-hover:bg-gold group-hover:text-ink transition-colors duration-500">
              <it.icon className="size-6" />
            </div>
            <h3 className="mt-6 text-xl font-display">{it.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
const services = [
  { icon: Scissors, title: "Hair Cut", desc: "Precision cuts sculpted to your face and lifestyle.", img: g1 },
  { icon: Wind, title: "Hair Styling", desc: "Blow-outs, waves and finishes for any occasion.", img: g2 },
  { icon: Palette, title: "Hair Coloring", desc: "Balayage, highlights and rich tone-on-tone shades.", img: g4 },
  { icon: Droplet, title: "Hair Treatment", desc: "Nourishing therapies that restore strength and shine.", img: g6 },
  { icon: User, title: "Beard Styling", desc: "Grooming, shaping and hot-towel finishes for men.", img: g3 },
  { icon: Flower2, title: "Facial", desc: "Rejuvenating facials tailored to your skin.", img: g2 },
  { icon: Sparkles, title: "Hair Wash", desc: "Relaxing scalp massage with premium products.", img: g6 },
  { icon: Crown, title: "Bridal / Event Styling", desc: "Signature looks for your most important days.", img: g5 },
];

function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <SectionHead eyebrow="Our Services" title={<>Crafted for every <span className="italic text-gold">chapter</span> of you.</>}
          desc="From everyday elegance to statement looks, our full-service menu covers hair, grooming and beauty." />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group relative overflow-hidden bg-white border border-border rounded-sm hover:shadow-[var(--shadow-luxe)] transition-all duration-500 hover:-translate-y-1"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={s.img} alt={s.title} loading="lazy"
                  className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="size-10 grid place-items-center rounded-sm bg-gold text-ink mb-3">
                  <s.icon className="size-5" />
                </div>
                <h3 className="font-display text-xl">{s.title}</h3>
                <p className="text-sm text-white/80 mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY US ---------------- */
function WhyUs() {
  const reasons = [
    "Experienced Team", "Latest Trends", "Affordable Prices",
    "Hygienic Environment", "Premium Products", "Customer Satisfaction",
  ];
  const [ref, inView] = useInView();
  const clients = useCounter(REVIEW_COUNT, inView);
  const years = useCounter(8, inView);
  const stylists = useCounter(12, inView);

  return (
    <section className="py-24 md:py-32 bg-ink text-white overflow-hidden">
      <div className="container-luxe grid lg:grid-cols-12 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img src={about} alt="Master stylist at work" loading="lazy"
                 className="size-full object-cover" width={1024} height={1280} />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
          <div className="absolute -bottom-6 -right-6 md:-right-10 bg-gold text-ink p-6 md:p-8 max-w-[220px] shadow-[var(--shadow-luxe)]">
            <div ref={ref} className="font-display text-5xl leading-none">{years}+</div>
            <div className="text-xs tracking-[0.2em] uppercase mt-2">Years of<br />Craftsmanship</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-6"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="gold-line" />
            <span className="eyebrow">Why Choose Us</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            An intentional space for <span className="italic text-gold">effortless</span> transformation.
          </h2>
          <p className="mt-6 text-white/70 leading-relaxed max-w-xl">
            {BUSINESS_NAME} was built around a simple idea: every guest should
            leave feeling more themselves. From consultation to final polish,
            every detail is considered.
          </p>

          <ul className="mt-10 grid sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => (
              <motion.li
                key={r}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="flex items-center gap-3 py-3 border-b border-white/10"
              >
                <span className="size-6 grid place-items-center rounded-full border border-gold/60 text-gold">
                  <Check className="size-3" />
                </span>
                <span className="text-white/90">{r}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <Stat value={clients} suffix="+" label="Happy Clients" />
            <Stat value={stylists} suffix="" label="Pro Stylists" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="border-l border-gold/50 pl-5">
      <div className="font-display text-4xl">{value}{suffix}</div>
      <div className="text-xs tracking-[0.2em] uppercase text-white/60 mt-1">{label}</div>
    </div>
  );
}

function useInView<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

/* ---------------- GALLERY ---------------- */
const gallery = [
  { src: g1, tall: true, alt: "Modern men's fade haircut" },
  { src: g2, tall: false, alt: "Elegant women's styling" },
  { src: g3, tall: true, alt: "Beard grooming close-up" },
  { src: g4, tall: false, alt: "Hair coloring service" },
  { src: g5, tall: true, alt: "Bridal updo styling" },
  { src: g6, tall: false, alt: "Salon interior detail" },
];

function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="container-luxe">
        <SectionHead eyebrow="Gallery" title={<>Signature <span className="italic text-gold">looks</span> from our chair.</>}
          desc="A curated glimpse of the work we're proud to have delivered." />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {gallery.map((g, i) => (
            <motion.button
              key={i}
              onClick={() => setLightbox(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-sm bg-muted ${g.tall ? "row-span-2 aspect-[3/5]" : "aspect-[4/5] md:aspect-square"}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy"
                   className="size-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="size-12 grid place-items-center rounded-full bg-gold text-ink">
                  <Sparkles className="size-5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md grid place-items-center p-6"
          >
            <button className="absolute top-6 right-6 text-white p-2" onClick={() => setLightbox(null)}>
              <X className="size-7" />
            </button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- REVIEWS ---------------- */
const reviews = [
  { name: "Ayesha Khan", role: "Regular Client", text: "Absolutely the best salon in Islamabad. The team truly listens and the results are always stunning." },
  { name: "Bilal Ahmed", role: "Business Professional", text: "Clean, precise and premium. My go-to for haircuts and beard grooming before every important meeting." },
  { name: "Sana Malik", role: "Bride", text: "My bridal styling was a dream. Elegant, unhurried and captured exactly the look I wanted." },
  { name: "Hamza Iqbal", role: "New Client", text: "Walked in unsure, walked out with the sharpest cut I've had in years. Highly recommended." },
  { name: "Zara Sheikh", role: "Colour Client", text: "The balayage work here is next level. Rich, dimensional and beautifully finished." },
  { name: "Omar Raza", role: "Regular Client", text: "Consistently premium service. Modern space, friendly team and always on trend." },
];

function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <SectionHead
              eyebrow="Client Stories"
              align="left"
              title={<>Loved by <span className="italic text-gold">{REVIEW_COUNT}+</span> clients.</>}
              desc="Real words from the people who walked in and never went anywhere else."
            />
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="text-center lg:text-right">
              <div className="flex justify-center lg:justify-end gap-1 text-gold mb-2">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-5 fill-current" />)}
              </div>
              <div className="font-display text-5xl">4.7</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">Based on {REVIEW_COUNT}+ reviews</div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="p-8 bg-white border border-border rounded-sm relative hover:border-gold/50 hover:-translate-y-1 transition-all duration-500 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="absolute top-6 right-6 text-gold/20 font-display text-6xl leading-none">"</div>
              <div className="flex gap-1 text-gold mb-4">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
              </div>
              <blockquote className="text-foreground leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border flex items-center gap-3">
                <div className="size-10 rounded-full bg-ink text-gold grid place-items-center font-display">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="container-luxe grid lg:grid-cols-12 gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="lg:col-span-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="gold-line" />
            <span className="eyebrow">Our Story</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
            A modern salon rooted in <span className="italic text-gold">craft</span>, care and quiet luxury.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            {BUSINESS_NAME} was founded on a belief that great hair is more
            than a service — it's a feeling. Nestled in the heart of F-7 Markaz,
            our studio blends contemporary aesthetics with warm, personal service.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            From precision cuts and colour to bridal styling and grooming, our
            team pairs global technique with the tone and taste of Islamabad.
            Every visit is unhurried, every product intentional, every finish
            considered.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              ["Personal", "Consultation"],
              ["Premium", "Products"],
              ["Modern", "Experience"],
            ].map(([a, b]) => (
              <div key={a} className="border-l border-gold pl-4">
                <div className="font-display text-lg">{a}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mt-1">{b}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
          className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img src={g6} alt="Salon detail" loading="lazy" className="aspect-[3/4] object-cover rounded-sm w-full" />
          <img src={g5} alt="Bridal styling" loading="lazy" className="aspect-[3/4] object-cover rounded-sm w-full mt-8" />
          <img src={g3} alt="Grooming" loading="lazy" className="aspect-[3/4] object-cover rounded-sm w-full -mt-4" />
          <img src={g2} alt="Colour" loading="lazy" className="aspect-[3/4] object-cover rounded-sm w-full mt-4" />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- CTA BANNER ---------------- */
function CtaBanner() {
  return (
    <section className="relative isolate py-24 md:py-32 text-white overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <img src={cta} alt="" loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/60" />
      </div>
      <div className="container-luxe text-center max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="flex justify-center items-center gap-3 mb-6">
            <span className="gold-line" />
            <span className="eyebrow">Book Your Visit</span>
            <span className="gold-line" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight text-balance">
            Ready for your <span className="italic text-gold">next look?</span>
          </h2>
          <p className="mt-6 text-white/70 max-w-xl mx-auto">
            Reserve your chair with our stylists. Walk in as you are, leave as
            the most refined version of yourself.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href="#contact" className="btn-gold" style={{ background: "var(--color-gold)", color: "#111", borderColor: "var(--color-gold)" }}>
              Book Appointment
            </a>
            <a href={`tel:${PHONE_TEL}`} className="btn-outline-gold">
              <Phone className="size-4" /> Call {PHONE}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <SectionHead eyebrow="Contact" title={<>Come <span className="italic text-gold">visit</span> the studio.</>}
          desc="We're just a call, a message or a short drive away." />

        <div className="mt-16 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            {[
              { icon: MapPin, title: "Address", body: ADDRESS },
              { icon: Phone, title: "Phone", body: PHONE, href: `tel:${PHONE_TEL}` },
              { icon: Clock, title: "Opening Hours", body: "Monday – Sunday · 10:00 AM – 10:00 PM" },
              { icon: Mail, title: "Email", body: "hello@crosshairstudio.pk" },
            ].map(it => (
              <div key={it.title} className="p-6 bg-white border border-border rounded-sm flex gap-4 hover:border-gold/50 transition-colors">
                <div className="size-11 grid place-items-center rounded-sm bg-ink text-gold shrink-0">
                  <it.icon className="size-5" />
                </div>
                <div>
                  <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{it.title}</div>
                  {it.href
                    ? <a href={it.href} className="font-display text-lg mt-1 block hover:text-gold transition-colors">{it.body}</a>
                    : <div className="font-display text-lg mt-1">{it.body}</div>}
                </div>
              </div>
            ))}
            <div className="overflow-hidden rounded-sm border border-border h-64">
              <iframe title="Genesis Salon location" src={MAPS_URL} className="size-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 4000); (e.target as HTMLFormElement).reset(); }}
            className="lg:col-span-7 bg-white border border-border rounded-sm p-8 md:p-10 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <Field label="Full Name" name="name" required />
              <Field label="Phone Number" name="phone" type="tel" required />
            </div>
            <SelectField label="Service" name="service" options={services.map(s => s.title)} />
            <TextareaField label="Message" name="message" />
            <button type="submit" className="btn-gold w-full md:w-auto" style={{ background: "var(--color-ink)", color: "#fff" }}>
              {sent ? "Message Sent — We'll Call Soon" : "Send Message"}
              <ArrowRight className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <input required={required} type={type} name={name}
        className="mt-2 w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-gold transition-colors" />
    </label>
  );
}
function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <select name={name} className="mt-2 w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-gold transition-colors">
        <option value="">Select a service</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
function TextareaField({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <textarea name={name} rows={4}
        className="mt-2 w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-gold transition-colors resize-none" />
    </label>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-luxe py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-sm border border-gold/60 text-gold">
              <Scissors className="size-4" />
            </span>
            <span className="font-display text-xl text-white">
              Genesis <span className="text-gold italic">Salon</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/60 max-w-xs">
            A premium salon in F-7 Markaz, Islamabad — where style, care and craft meet.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="Social"
                 className="size-10 grid place-items-center rounded-sm border border-white/15 hover:border-gold hover:text-gold transition-colors">
                <I className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-white text-lg mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {["Home","Services","Gallery","Reviews","About","Contact"].map(l => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-gold transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-white text-lg mb-5">Services</h4>
          <ul className="space-y-3 text-sm">
            {services.slice(0, 6).map(s => <li key={s.title}><a href="#services" className="hover:text-gold transition-colors">{s.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-white text-lg mb-5">Visit</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex gap-3"><MapPin className="size-4 text-gold shrink-0 mt-0.5" /><span>{ADDRESS}</span></li>
            <li className="flex gap-3"><Phone className="size-4 text-gold shrink-0 mt-0.5" /><a href={`tel:${PHONE_TEL}`} className="hover:text-gold">{PHONE}</a></li>
            <li className="flex gap-3"><Clock className="size-4 text-gold shrink-0 mt-0.5" /><span>Mon – Sun<br />10:00 AM – 10:00 PM</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-luxe py-6 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-white/50">
          <div>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</div>
          <div>Crafted with care in Islamabad.</div>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- SHARED ---------------- */
function SectionHead({ eyebrow, title, desc, align = "center" }:
  { eyebrow: string; title: React.ReactNode; desc?: string; align?: "center" | "left" }) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8 }}
      className={isCenter ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}
    >
      <div className={`flex items-center gap-3 mb-5 ${isCenter ? "justify-center" : ""}`}>
        <span className="gold-line" />
        <span className="eyebrow">{eyebrow}</span>
        {isCenter && <span className="gold-line" />}
      </div>
      <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">{title}</h2>
      {desc && <p className="mt-5 text-muted-foreground leading-relaxed">{desc}</p>}
    </motion.div>
  );
}
