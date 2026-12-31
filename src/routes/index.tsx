import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  ChevronRight,
  Cloud,
  Handshake,
  Laptop,
  MapPin,
  Menu,
  Network,
  Phone,
  Server,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "../assets/compucare-logo-transparent.png.asset.json";
import proprietorPhoto from "../assets/shashikant-hande.png.asset.json";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Compucare", href: "#why-compucare" },
  { label: "Contact", href: "#contact" },
] as const;

const services = [
  {
    title: "Computer & laptop sales",
    description:
      "Find the right systems, accessories, and components for your business or home.",
    icon: Laptop,
    points: [
      "Desktops, laptops, Refurbised Laptops and custom systems",
      "Printers, monitors, and peripherals",
      "Components, upgrades, and replacement parts",
    ],
  },
  {
    title: "IT support & maintenance",
    description:
      "Practical technical help to keep your computers running smoothly.",
    icon: Wrench,
    points: [
      "Desktop and laptop troubleshooting",
      "Hardware repair and upgrades",
      "Operating system and software setup",
    ],
  },
  {
    title: "Networking solutions",
    description:
      "Reliable wired and wireless connections for offices and businesses.",
    icon: Network,
    points: [
      "WAN, LAN, Wi-Fi, and structured cabling",
      "Router, switch, and firewall setup",
      "Network troubleshooting and maintenance",
    ],
  },
  {
    title: "IT infrastructure",
    description:
      "Technology foundations that help your team stay productive and connected.",
    icon: Server,
    points: [
      "Server installation and configuration",
      "Data storage, backup, and recovery",
      "UPS and infrastructure maintenance",
    ],
  },
  {
    title: "CCTV & security",
    description:
      "Camera and surveillance systems configured around your workplace needs.",
    icon: Camera,
    points: [
      "CCTV and IP camera installation",
      "NVR and DVR configuration",
      "Surveillance networking and support",
    ],
  },
  {
    title: "Digital technology",
    description:
      "Helpful digital tools for clearer communication and more efficient work.",
    icon: Cloud,
    points: [
      "Cloud-based technology solutions",
      "Email and business communication",
      "Domain and website designing",
      "Software and application support",
    ],
  },
] as const;

const customerColumns = [
  [
    "Adage Automation Pvt. Ltd.",
    "Amigos Hotel, Goa",
    "Ganesh Benzoplast Ltd.",
    "Microtech Solutions",
    "Universal Fire & Services Ltd.",
  ],
  [
    "CSS Global Forwarding India Pvt. Ltd.",
    "DPM Instruments Pvt. Ltd.",
    "C Prompt Solutions Pvt. Ltd.",
    "Atharva Indane Gas",
    "JVK Power Express Pvt. Ltd.",
  ],
] as const;

const reasons = [
  {
    title: "Complete IT solutions",
    description: "Multiple technology needs supported under one roof.",
  },
  {
    title: "Quality products",
    description: "Reliable computer hardware and IT equipment for everyday work.",
  },
  {
    title: "Professional support",
    description: "Practical troubleshooting and technical assistance when you need it.",
  },
  {
    title: "Solutions for your needs",
    description: "Cost-conscious recommendations shaped around your requirements.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Compucare | Complete IT Solutions" },
      {
        name: "description",
        content:
          "Computer sales, technical support, networking, IT infrastructure, CCTV, and digital technology solutions from Compucare in Vashi, Navi Mumbai.",
      },
      { property: "og:title", content: "Compucare | Complete IT Solutions" },
      {
        property: "og:description",
        content:
          "Your technology partner for computer sales, dependable support, networking, and complete IT solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);
  const [scrolled, setScrolled] = useState(false);
  const customersRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const section = customersRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    section.dataset['draw'] = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        section.dataset['draw'] = "play";
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <main id="home" className="min-h-screen bg-background text-foreground">
      <header className={`sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-lg" : ""}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
          <a
            href="#home"
            aria-label="Compucare home"
            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <img
              src={logoAsset.url}
              alt="Compucare — complete IT solutions"
              width={560}
              height={155}
              fetchPriority="high"
              className="h-auto w-36 sm:w-44"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="tel:+919324270316"
              className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:inline-flex"
            >
              <Phone aria-hidden="true" className="size-4" />
              <span>Call Compucare</span>
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
              className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
            >
              {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </div>

        <div className={`compucare-menu md:hidden ${mobileOpen ? "is-open" : ""}`} inert={!mobileOpen}>
          <div className="min-h-0 overflow-hidden">
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-3 md:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="tel:+919324270316"
                onClick={closeMenu}
                className="mt-1 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Phone aria-hidden="true" className="size-4" />
                Call +91 93242 70316
              </a>
            </div>
          </nav>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-linear-to-br from-brand-navy via-brand-blue to-primary text-primary-foreground">
        <div className="compucare-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
        <div className="compucare-drift absolute -right-40 -top-44 -z-10 size-[34rem] rounded-full border border-primary-foreground/10" aria-hidden="true" />
        <div className="compucare-drift compucare-drift-reverse absolute -bottom-64 -left-32 -z-10 size-[34rem] rounded-full border border-primary-foreground/10" aria-hidden="true" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:py-24">
          <div className="compucare-entrance max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-primary-foreground/90 uppercase">
              <span className="size-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
              Complete IT solutions · Vashi
            </div>
            <h1 className="max-w-2xl text-4xl leading-[1.08] font-semibold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              Technology that works as hard as you do.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">
              Compucare brings computer sales, technical support, networking, and digital technology together—so you can focus on the work ahead.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-brand-navy shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Explore our services
                <ArrowRight aria-hidden="true" className="compucare-arrow size-4" />
              </a>
              <a
                href="https://wa.me/919324270316?text=Hello%20Compucare%2C%20I%27d%20like%20to%20ask%20about%20your%20IT%20services."
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                WhatsApp our team
                <ChevronRight aria-hidden="true" className="compucare-arrow size-4" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/75">
              <span className="inline-flex items-center gap-2"><BadgeCheck aria-hidden="true" className="size-4 text-brand-cyan" /> Reliable support</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck aria-hidden="true" className="size-4 text-brand-cyan" /> Quality products</span>
              <span className="inline-flex items-center gap-2"><BadgeCheck aria-hidden="true" className="size-4 text-brand-cyan" /> Cost-conscious solutions</span>
            </div>
          </div>

          <div className="compucare-entrance compucare-entrance-delayed relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2.5rem] border border-primary-foreground/10" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] border border-primary-foreground/20 bg-background/10 p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-primary-foreground/15 pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/65 uppercase">One technology partner</p>
                  <p className="mt-2 text-xl font-semibold text-primary-foreground sm:text-2xl">IT, made simpler.</p>
                </div>
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary-foreground/10 text-brand-cyan">
                  <ShieldCheck aria-hidden="true" className="size-6" />
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/10 p-4">
                  <div className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 text-brand-cyan"><Laptop aria-hidden="true" className="size-5" /></div>
                  <p className="mt-4 font-semibold text-primary-foreground">Computers & devices</p>
                  <p className="mt-1 text-sm leading-6 text-primary-foreground/65">Sales, upgrades, and accessories</p>
                </div>
                <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/10 p-4">
                  <div className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 text-brand-cyan"><Wrench aria-hidden="true" className="size-5" /></div>
                  <p className="mt-4 font-semibold text-primary-foreground">Support & service</p>
                  <p className="mt-1 text-sm leading-6 text-primary-foreground/65">Help for everyday IT needs</p>
                </div>
                <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/10 p-4">
                  <div className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 text-brand-cyan"><Network aria-hidden="true" className="size-5" /></div>
                  <p className="mt-4 font-semibold text-primary-foreground">Connected workspaces</p>
                  <p className="mt-1 text-sm leading-6 text-primary-foreground/65">Networking and infrastructure</p>
                </div>
                <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/10 p-4">
                  <div className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 text-brand-cyan"><Camera aria-hidden="true" className="size-5" /></div>
                  <p className="mt-4 font-semibold text-primary-foreground">Security & digital</p>
                  <p className="mt-1 text-sm leading-6 text-primary-foreground/65">CCTV and modern technology</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground/80">
                <span>Technology partner for businesses and individuals</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-brand-cyan" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="scroll-mt-24 bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-brand-blue uppercase">About Compucare</p>
            <h2 id="about-title" className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-tight text-brand-navy sm:text-4xl">
              Empowering businesses through technology.
            </h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-8 text-foreground/80">
              Serving customers for 20 years, Compucare is an IT solutions and computer services company focused on bringing practical technology solutions together under one roof. From computer and laptop sales to networking, infrastructure, and technical support, we work to understand your needs and recommend dependable, affordable solutions.
            </p>
            <p className="mt-5 leading-7 text-muted-foreground">
              Our customer-first approach is built around quality products, professional service, and long-term relationships—helping businesses and individuals stay connected, productive, and ready for what comes next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Computer sales", "Technical support", "Business networking", "Security systems"].map((item) => (
                <span key={item} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/80">{item}</span>
              ))}
            </div>
            <article className="mt-10 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-3xl border border-border bg-card p-5 shadow-sm sm:gap-6 sm:p-6">
              <img src={proprietorPhoto.url} alt="Shashikant Hande, proprietor of Compucare" width={1073} height={1465} loading="lazy" className="h-24 w-20 shrink-0 rounded-2xl object-cover object-top sm:h-28 sm:w-24" />
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.16em] text-brand-blue uppercase">Meet the proprietor</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-brand-navy">Mr. Shashikant Hande</h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">Owner and Proprietor</p>
              </div>
              <div className="col-span-2 space-y-3 border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
                <p>
                  He has over 20 years of experience in the IT industry, providing reliable technology solutions and professional services to businesses across various industries. Having worked with and served multiple companies, he brings extensive practical knowledge, technical expertise, and a customer-focused approach to every project.
                </p>
                <p>
                  He is committed to delivering quality services, building long-term professional relationships, and providing dependable, affordable, and effective IT solutions tailored to clients’ needs.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="scroll-mt-24 bg-brand-soft py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.16em] text-brand-blue uppercase">What we do</p>
              <h2 id="services-title" className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-brand-navy sm:text-4xl">Technology support, all in one place.</h2>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">From choosing equipment to keeping your systems connected, get help across the technology your work depends on.</p>
            </div>
            <a href="#contact" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand-blue transition hover:gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
              Talk through your needs <ArrowRight aria-hidden="true" className="compucare-arrow size-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="group rounded-3xl border border-border/80 bg-card p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand-blue transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.16em] text-muted-foreground/70">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-brand-navy">{service.title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{service.description}</p>
                  <ul className="mt-5 space-y-3 border-t border-border pt-5">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-5 text-foreground/75">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-blue" aria-hidden="true">
                          <ChevronRight className="size-3" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why-compucare" aria-labelledby="why-title" className="scroll-mt-24 bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10">
          <div className="max-w-lg">
            <p className="text-sm font-semibold tracking-[0.16em] text-brand-blue uppercase">Why Compucare</p>
            <h2 id="why-title" className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-brand-navy sm:text-4xl">The right technology, with dependable support.</h2>
            <p className="mt-5 leading-7 text-muted-foreground">Technology should make work easier. We pair practical guidance with dependable products and services to help you move forward confidently.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {reasons.map((reason) => (
              <article key={reason.title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="mb-4 grid size-10 place-items-center rounded-xl bg-brand-soft text-brand-blue"><BadgeCheck aria-hidden="true" className="size-5" /></div>
                <h3 className="font-semibold text-brand-navy">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Our mission and vision" className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-2 lg:px-10">
          <article className="rounded-3xl border border-border/80 bg-card p-7 sm:p-9">
            <div className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand-blue"><BadgeCheck aria-hidden="true" className="size-5" /></div>
            <p className="mt-6 text-sm font-semibold tracking-[0.16em] text-brand-blue uppercase">Our mission</p>
            <h2 className="mt-3 text-2xl leading-snug font-semibold tracking-tight text-brand-navy">Make technology a practical advantage.</h2>
            <p className="mt-4 leading-7 text-muted-foreground">To deliver reliable, innovative, and affordable IT products and services that empower businesses and individuals through technology.</p>
          </article>
          <article className="rounded-3xl border border-border/80 bg-card p-7 sm:p-9">
            <div className="grid size-11 place-items-center rounded-2xl bg-brand-soft text-brand-blue"><ShieldCheck aria-hidden="true" className="size-5" /></div>
            <p className="mt-6 text-sm font-semibold tracking-[0.16em] text-brand-blue uppercase">Our vision</p>
            <h2 className="mt-3 text-2xl leading-snug font-semibold tracking-tight text-brand-navy">Be the partner you can count on.</h2>
            <p className="mt-4 leading-7 text-muted-foreground">To become a trusted and preferred IT solutions partner through quality service, new technologies, and lasting customer relationships.</p>
          </article>
        </div>
      </section>

      <section ref={customersRef} id="customers" aria-labelledby="customers-title" className="scroll-mt-24 bg-linear-to-br from-brand-navy via-brand-blue to-primary py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 id="customers-title" className="flex items-center justify-center gap-3 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            <Handshake aria-hidden="true" className="size-9 shrink-0" />
            Our Happy Customers
          </h2>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {customerColumns.map((column) => (
              <ul key={column[0]}>
                {column.map((customer, index) => (
                  <li key={customer} style={{ "--i": index } as CSSProperties} className="group relative pb-10 pl-9 leading-6 last:pb-0">
                    <span aria-hidden="true" className="compucare-diamond absolute top-1.5 left-0 size-3 rotate-45 bg-primary-foreground" />
                    <span aria-hidden="true" className="compucare-line absolute top-6 -bottom-1 left-[5.5px] w-px bg-primary-foreground/50 group-last:hidden" />
                    {customer}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 bg-background px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-linear-to-br from-brand-navy via-brand-blue to-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="compucare-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="absolute -right-24 -top-40 size-96 rounded-full border border-primary-foreground/10" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.16em] text-primary-foreground/70 uppercase">Let’s connect and grow together</p>
              <h2 id="contact-title" className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">Let’s find the right solution for you.</h2>
              <p className="mt-5 max-w-xl leading-7 text-primary-foreground/80">Looking for computers, laptops, IT support, networking, or complete technology solutions? Tell us what you need and we’ll be glad to help.</p>
              <div className="mt-6 grid gap-3 text-sm text-primary-foreground/80">
                <span className="inline-flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-cyan" /> <span><strong className="font-semibold text-primary-foreground">Registered address:</strong>{"\u00a0"}No. 08, B-2/17, Sector 15, Vashi, Navi Mumbai 400703</span></span>
                <span className="inline-flex items-center gap-2"><Phone aria-hidden="true" className="size-4 text-brand-cyan" /> +91 93242 70316</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href="tel:+919324270316" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-brand-navy shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Phone aria-hidden="true" className="size-4" /> Call Compucare
              </a>
              <a href="https://wa.me/919324270316?text=Hello%20Compucare%2C%20I%27d%20like%20to%20ask%20about%20your%20IT%20services." target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                Message on WhatsApp <ArrowRight aria-hidden="true" className="compucare-arrow size-4" />
              </a>
            </div>
          </div>
          <div className="relative mt-10 border-t border-primary-foreground/15 pt-5 text-sm text-primary-foreground/70">
            Compucare — Technology Made Simple. Solutions Made Reliable.
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-brand-mist">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <a href="#home" aria-label="Back to Compucare home" className="inline-flex w-fit rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <img src={logoAsset.url} alt="Compucare" width={560} height={155} loading="lazy" className="h-auto w-36" />
          </a>
          <div className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-right">
            <p><span className="font-medium text-foreground">Registered:</span>{"\u00a0"}No. 08, B-2/17, Sector 15, Vashi, Navi Mumbai 400703</p>
            <p className="mt-1">GSTIN: 27ABIPH8228E1ZO</p>
          </div>
          <a href="tel:+919324270316" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <Phone aria-hidden="true" className="size-4" /> +91 93242 70316
          </a>
        </div>
      </footer>
    </main>
  );
}
