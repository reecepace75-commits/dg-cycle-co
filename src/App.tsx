import { useState, type FormEvent } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  Wrench,
  X,
} from 'lucide-react';
import {
  BIKE_DISCIPLINES,
  BRAND_LOGOS,
  PILLARS,
  REVIEW_HIGHLIGHTS,
  SERVICE_FOOTNOTES,
  SERVICE_TIERS,
  SHOP_INFO,
} from './data/shopData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Workshop', href: '#workshop' },
  { label: 'Suspension', href: '#suspension' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit & Book', href: '#visit' },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDiscipline, setSelectedDiscipline] = useState(BIKE_DISCIPLINES[0]);
  const [selectedService, setSelectedService] = useState('General Service ($175*)');
  const [riderName, setRiderName] = useState('');
  const [riderContact, setRiderContact] = useState('');
  const [bikeDetails, setBikeDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleSelectService = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
    setSubmittedMailto(null);
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Service / Shop Enquiry: ${selectedService}`);
    const bodyLines = [
      `Name: ${riderName.trim()}`,
      `Phone or Email: ${riderContact.trim()}`,
      `Bike Type: ${selectedDiscipline.label}`,
      `Service / Topic: ${selectedService}`,
      bikeDetails.trim() ? `Bike Model: ${bikeDetails.trim()}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);
    const mailto = `mailto:${SHOP_INFO.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    setSubmittedMailto(mailto);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#121417]">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-[#E2DDD4] bg-[#F7F5F0]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <a href="#" className="group flex items-center gap-3 focus:outline-none">
              <img
                src="/images/logo.webp"
                alt="DG Cycle Co logo"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-[#121417]/10 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="leading-tight">
                <span className="font-display block text-xl font-bold tracking-wide uppercase">
                  DG Cycle Co
                </span>
                <span className="font-mono-tech block text-[11px] tracking-wider text-[#5A5F66] uppercase">
                  Orange NSW • Est. 2000
                </span>
              </div>
            </a>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#2C3138] transition-colors hover:text-[#C84316]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={SHOP_INFO.phoneHref}
                className="font-mono-tech inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[#2C3138] transition-colors hover:text-[#C84316]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C84316]" />
                {SHOP_INFO.phoneDisplay}
              </a>
              <a
                href="#visit"
                className="inline-flex items-center gap-2 rounded-full bg-[#C84316] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#AD3710] active:scale-[0.98]"
              >
                Book a Service
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-[#D8D2C7] p-2 text-[#121417] md:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-[#E2DDD4] bg-[#F7F5F0] px-4 py-4 md:hidden">
              <div className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-base font-medium text-[#121417] hover:text-[#C84316]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 flex flex-col gap-2 border-t border-[#E2DDD4] pt-3">
                  <a
                    href={SHOP_INFO.phoneHref}
                    className="font-mono-tech inline-flex items-center gap-2 py-2 text-sm font-medium text-[#121417]"
                  >
                    <Phone className="h-4 w-4 text-[#C84316]" />
                    {SHOP_INFO.phoneDisplay}
                  </a>
                  <a
                    href="#visit"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C84316] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Book a Service
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </header>

        <main>
          {/* Hero */}
          <section className="relative overflow-hidden bg-[#121417] text-white">
            <div className="absolute inset-0">
              <img
                src="/images/hero-bike.webp"
                alt="Road bike displayed at DG Cycle Co"
                className="h-full w-full object-cover object-center opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#121417] via-[#121417]/88 to-[#121417]/50" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-transparent" />
            </div>

            <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="max-w-2xl"
              >
                <div className="mb-5 flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs tracking-wider text-[#F3B099] uppercase backdrop-blur-sm">
                    <MapPin className="h-3.5 w-3.5 text-[#E4572E]" />
                    110 Summer St, Orange NSW
                  </span>
                  <span className="font-mono-tech inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs tracking-wider text-[#D0D4DA] uppercase">
                    Est. 2000
                  </span>
                </div>

                <h1 className="font-display text-5xl leading-[0.92] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl">
                  Orange&apos;s local bike shop, built by riders since 2000.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D0D4DA] sm:text-lg">
                  Scott and the team put you on the right bike, keep it running cleanly, and stock
                  the spares, clothing, nutrition and hydration for Central West roads and trails.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#workshop"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C84316] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#AD3710] active:scale-[0.98]"
                  >
                    Explore Workshop Tiers
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                  >
                    Meet the Team
                  </a>
                </div>
              </motion.div>

              {/* Fact Bar */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_OUT }}
                className="mt-16 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4"
              >
                <div>
                  <p className="font-display text-3xl font-bold text-white">2000</p>
                  <p className="mt-1 text-xs text-[#A9B0BA]">Started in Orange by keen cyclists</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">Road to BMX</p>
                  <p className="mt-1 text-xs text-[#A9B0BA]">Bikes, spares, kit &amp; nutrition</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">From $115*</p>
                  <p className="mt-1 text-xs text-[#A9B0BA]">Transparent workshop tiers</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white">Mon - Sat</p>
                  <p className="mt-1 text-xs text-[#A9B0BA]">Open 6 days on Summer St</p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Brands You Trust Marquee */}
          <section className="border-b border-[#E2DDD4] bg-white py-8" aria-label="Brands stocked">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="font-mono-tech text-xs font-semibold tracking-widest text-[#C84316] uppercase">
                  The Brands You Trust
                </p>
                <p className="text-xs text-[#5A5F66]">
                  Road, MTB, BMX, clothing, nutrition and year-round riding gear
                </p>
              </div>
            </div>

            <div className="marquee-mask overflow-hidden">
              <div className="animate-marquee items-center gap-12 px-6">
                {[...BRAND_LOGOS, ...BRAND_LOGOS].map((brand, idx) => (
                  <img
                    key={`${brand.id}-${idx}`}
                    src={brand.src}
                    alt={brand.alt}
                    loading="lazy"
                    className="h-8 w-auto shrink-0 object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:h-9"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* About / Who We Are */}
          <section id="about" className="py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="lg:col-span-6"
                >
                  <p className="font-mono-tech text-xs font-semibold tracking-widest text-[#C84316] uppercase">
                    Who We Are
                  </p>
                  <h2 className="font-display mt-2 text-4xl leading-none font-bold tracking-tight uppercase sm:text-5xl">
                    Quality time on the bike starts with people who ride.
                  </h2>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3B4048]">
                    <p>
                      DG Cycle Co was started by keen cyclists in 2000. Since then, Scott and the
                      team have built the business into a first-class bike store serving Orange and
                      the wider Central West NSW cycling community.
                    </p>
                    <p>
                      Because the team rides, we bring practical perspective when putting you on the
                      right bike and handling repair or upgrade requests. Whether you are chasing
                      mileage on the road or lining up on dirt, DG&apos;s is focused on your
                      quality time on the bike.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {PILLARS.map((pillar) => (
                      <div
                        key={pillar.title}
                        className="rounded-xl border border-[#E2DDD4] bg-white p-4 transition-colors hover:border-[#C84316]/50"
                      >
                        <h3 className="font-display text-xl font-bold uppercase text-[#121417]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#525862]">
                          {pillar.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
                  className="grid gap-4 sm:grid-cols-2 lg:col-span-6"
                >
                  <div className="group overflow-hidden rounded-2xl border border-[#E2DDD4] bg-white shadow-sm sm:mt-8">
                    <div className="overflow-hidden">
                      <img
                        src="/images/workshop-team.webp"
                        alt="DG Cycle Co team member working in the Orange workshop"
                        className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-80"
                      />
                    </div>
                    <div className="border-t border-[#E2DDD4] px-4 py-3">
                      <p className="font-mono-tech text-xs text-[#5A5F66]">
                        In the workshop at 110 Summer St
                      </p>
                    </div>
                  </div>

                  <div className="group overflow-hidden rounded-2xl border border-[#E2DDD4] bg-white shadow-sm">
                    <div className="overflow-hidden">
                      <img
                        src="/images/cyclist-bike.webp"
                        alt="Cyclist standing with their bike"
                        className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-80"
                      />
                    </div>
                    <div className="border-t border-[#E2DDD4] px-4 py-3">
                      <p className="font-mono-tech text-xs text-[#5A5F66]">
                        Built for Central West roads and trails
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Interactive Workshop Servicing */}
          <section id="workshop" className="border-y border-[#E2DDD4] bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="font-mono-tech text-xs font-semibold tracking-widest text-[#C84316] uppercase">
                    Workshop &amp; Servicing
                  </p>
                  <h2 className="font-display mt-2 text-4xl leading-none font-bold tracking-tight uppercase sm:text-5xl">
                    Clear service tiers, tuned and test-ridden.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#525862]">
                  Select your bike type below to see tailored workshop notes, then pick the service
                  tier that fits your ride.
                </p>
              </div>

              {/* Interactive Bike Discipline Selector */}
              <div className="mt-8 rounded-2xl border border-[#E2DDD4] bg-[#F7F5F0] p-4 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bike discipline">
                    {BIKE_DISCIPLINES.map((disc) => {
                      const active = disc.id === selectedDiscipline.id;
                      return (
                        <button
                          key={disc.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedDiscipline(disc)}
                          className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            active ? 'text-white' : 'text-[#2C3138] hover:text-[#121417]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="discipline-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-[#121417]"
                            />
                          )}
                          <span className="relative z-10">{disc.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-start gap-2.5 text-xs text-[#3B4048] sm:text-sm">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C84316]" />
                    <span>{selectedDiscipline.note}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {SERVICE_TIERS.map((tier, idx) => (
                  <motion.div
                    key={tier.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                      tier.featured
                        ? 'border-[#C84316] bg-[#121417] text-white shadow-xl'
                        : 'border-[#E2DDD4] bg-[#F7F5F0] text-[#121417] hover:border-[#C84316]/40 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {tier.featured && (
                            <span className="font-mono-tech mb-2 inline-block rounded-full bg-[#C84316] px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-white uppercase">
                              Most Popular
                            </span>
                          )}
                          <h3 className="font-display text-3xl font-bold uppercase">{tier.name}</h3>
                        </div>
                        <span className="font-display text-4xl font-extrabold text-[#C84316]">
                          {tier.price}
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          tier.featured ? 'text-[#C6CCD4]' : 'text-[#525862]'
                        }`}
                      >
                        {tier.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {tier.operations.map((op) => (
                          <li key={op} className="flex items-start gap-2.5 text-sm">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C84316]" />
                            <span className={tier.featured ? 'text-[#E5E8EC]' : 'text-[#2C3138]'}>
                              {op}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectService(`${tier.name} (${tier.price})`)}
                      className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                        tier.featured
                          ? 'bg-[#C84316] text-white hover:bg-[#AD3710]'
                          : 'bg-[#121417] text-white hover:bg-[#2A2F36]'
                      }`}
                    >
                      Select {tier.name}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 grid gap-1.5 rounded-xl border border-[#E2DDD4] bg-[#F7F5F0] p-4 sm:grid-cols-2">
                {SERVICE_FOOTNOTES.map((note) => (
                  <p key={note} className="font-mono-tech text-xs text-[#5A5F66]">
                    {note}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Suspension Servicing */}
          <section id="suspension" className="bg-[#121417] py-16 text-white sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="overflow-hidden rounded-2xl border border-white/10 lg:col-span-6"
                >
                  <img
                    src="/images/suspension-fork.webp"
                    alt="Mountain bike suspension fork serviced at DG Cycle Co"
                    className="h-80 w-full object-cover sm:h-96"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
                  className="lg:col-span-6"
                >
                  <p className="font-mono-tech inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F3B099] uppercase">
                    <Wrench className="h-3.5 w-3.5 text-[#E4572E]" />
                    Specialist Suspension Servicing
                  </p>
                  <h2 className="font-display mt-3 text-4xl leading-none font-bold tracking-tight uppercase sm:text-5xl">
                    Suspension not feeling like it used to?
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#D0D4DA]">
                    Our qualified and experienced technicians service your bike&apos;s suspension to
                    restore performance and extend component lifespan. Whether you ride
                    cross-country or downhill, freshly serviced forks and shocks keep traction
                    predictable on rough descents.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleSelectService('Specialist Suspension Service')}
                      className="inline-flex items-center gap-2 rounded-full bg-[#C84316] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#AD3710] active:scale-[0.98]"
                    >
                      Book Suspension Service
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={SHOP_INFO.phoneHref}
                      className="font-mono-tech inline-flex items-center gap-2 text-sm text-[#D0D4DA] hover:text-white"
                    >
                      <Phone className="h-4 w-4 text-[#E4572E]" />
                      Call {SHOP_INFO.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Google Reviews */}
          <section id="reviews" className="border-b border-[#E2DDD4] bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="font-mono-tech text-xs font-semibold tracking-widest text-[#C84316] uppercase">
                    Local Rider Reputation
                  </p>
                  <h2 className="font-display mt-2 text-4xl leading-none font-bold tracking-tight uppercase sm:text-5xl">
                    Rated {SHOP_INFO.googleRating.score} out of 5 on Google.
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#E2DDD4] bg-[#F7F5F0] px-4 py-3">
                    <div className="flex items-center gap-1 text-[#C84316]" aria-label="4.8 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <div className="leading-tight">
                      <p className="font-display text-xl font-bold text-[#121417]">
                        {SHOP_INFO.googleRating.score} / {SHOP_INFO.googleRating.outOf}
                      </p>
                      <p className="font-mono-tech text-[11px] text-[#5A5F66]">
                        {SHOP_INFO.googleRating.countLabel}
                      </p>
                    </div>
                  </div>

                  <a
                    href={SHOP_INFO.socials.googleReviews}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#121417] px-5 py-3 text-sm font-semibold text-[#121417] transition-colors hover:bg-[#121417] hover:text-white"
                  >
                    Read Google Reviews
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {REVIEW_HIGHLIGHTS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                    className="rounded-2xl border border-[#E2DDD4] bg-[#F7F5F0] p-6"
                  >
                    <div className="mb-3 flex items-center gap-1 text-[#C84316]" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#121417]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525862]">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Visit & Book */}
          <section id="visit" className="py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid gap-10 lg:grid-cols-12">
                {/* Store Info */}
                <div className="space-y-6 lg:col-span-5">
                  <div>
                    <p className="font-mono-tech text-xs font-semibold tracking-widest text-[#C84316] uppercase">
                      Visit or Get in Touch
                    </p>
                    <h2 className="font-display mt-2 text-4xl leading-none font-bold tracking-tight uppercase sm:text-5xl">
                      Drop in on Summer Street.
                    </h2>
                    <p className="mt-3 text-base text-[#525862]">
                      Talk with our friendly team about your next bike, a workshop booking or parts
                      for your current setup.
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-[#E2DDD4] bg-white shadow-sm">
                    <img
                      src="/images/store-banner.webp"
                      alt="DG Cycle Co store in Orange NSW"
                      className="h-44 w-full object-cover"
                    />
                    <div className="space-y-4 p-5">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C84316]" />
                        <div>
                          <p className="text-sm font-semibold text-[#121417]">Address</p>
                          <a
                            href={SHOP_INFO.mapsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-[#525862] underline-offset-2 hover:text-[#C84316] hover:underline"
                          >
                            {SHOP_INFO.address}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C84316]" />
                        <div>
                          <p className="text-sm font-semibold text-[#121417]">Phone</p>
                          <a
                            href={SHOP_INFO.phoneHref}
                            className="font-mono-tech text-sm text-[#525862] hover:text-[#C84316]"
                          >
                            {SHOP_INFO.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C84316]" />
                        <div>
                          <p className="text-sm font-semibold text-[#121417]">Email</p>
                          <a
                            href={SHOP_INFO.emailHref}
                            className="text-sm text-[#525862] hover:text-[#C84316]"
                          >
                            {SHOP_INFO.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C84316]" />
                        <div className="w-full">
                          <p className="text-sm font-semibold text-[#121417]">Opening Hours</p>
                          <dl className="mt-1 space-y-1 text-sm text-[#525862]">
                            {SHOP_INFO.hours.map((row) => (
                              <div key={row.days} className="flex justify-between">
                                <dt>{row.days}</dt>
                                <dd className="font-mono-tech text-xs">{row.time}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enquiry Form */}
                <div className="lg:col-span-7">
                  <div className="rounded-2xl border border-[#E2DDD4] bg-white p-6 shadow-sm sm:p-8">
                    <h3 className="font-display text-3xl font-bold uppercase">
                      Request a Workshop Booking or Bike Advice
                    </h3>
                    <p className="mt-2 text-sm text-[#525862]">
                      Choose a service or general enquiry below and we&apos;ll prepare your message
                      for Scott and the team.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="service-select"
                            className="block text-sm font-semibold text-[#121417]"
                          >
                            Service or enquiry type
                          </label>
                          <select
                            id="service-select"
                            value={selectedService}
                            onChange={(e) => setSelectedService(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-sm text-[#121417] focus:border-[#C84316] focus:outline-none"
                          >
                            <option value="Base Service ($115*)">Base Service ($115*)</option>
                            <option value="General Service ($175*)">General Service ($175*)</option>
                            <option value="Premium Service ($260*)">Premium Service ($260*)</option>
                            <option value="Specialist Suspension Service">
                              Specialist Suspension Service
                            </option>
                            <option value="New Bike / Fit Enquiry">New Bike / Fit Enquiry</option>
                            <option value="Spares, Clothing or Nutrition">
                              Spares, Clothing or Nutrition
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="discipline-select"
                            className="block text-sm font-semibold text-[#121417]"
                          >
                            Bike type
                          </label>
                          <select
                            id="discipline-select"
                            value={selectedDiscipline.id}
                            onChange={(e) => {
                              const found = BIKE_DISCIPLINES.find((d) => d.id === e.target.value);
                              if (found) setSelectedDiscipline(found);
                            }}
                            className="mt-1.5 w-full rounded-xl border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-sm text-[#121417] focus:border-[#C84316] focus:outline-none"
                          >
                            {BIKE_DISCIPLINES.map((disc) => (
                              <option key={disc.id} value={disc.id}>
                                {disc.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="rider-name"
                            className="block text-sm font-semibold text-[#121417]"
                          >
                            Your name
                          </label>
                          <input
                            id="rider-name"
                            type="text"
                            required
                            value={riderName}
                            onChange={(e) => setRiderName(e.target.value)}
                            placeholder="Alex Taylor"
                            className="mt-1.5 w-full rounded-xl border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-sm text-[#121417] placeholder:text-[#8A8F98] focus:border-[#C84316] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="rider-contact"
                            className="block text-sm font-semibold text-[#121417]"
                          >
                            Phone or email
                          </label>
                          <input
                            id="rider-contact"
                            type="text"
                            required
                            value={riderContact}
                            onChange={(e) => setRiderContact(e.target.value)}
                            placeholder="0400 000 000 or email"
                            className="mt-1.5 w-full rounded-xl border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-sm text-[#121417] placeholder:text-[#8A8F98] focus:border-[#C84316] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="bike-details"
                          className="block text-sm font-semibold text-[#121417]"
                        >
                          Bike make &amp; model (optional)
                        </label>
                        <input
                          id="bike-details"
                          type="text"
                          value={bikeDetails}
                          onChange={(e) => setBikeDetails(e.target.value)}
                          placeholder={selectedDiscipline.defaultModelPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-sm text-[#121417] placeholder:text-[#8A8F98] focus:border-[#C84316] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rider-notes"
                          className="block text-sm font-semibold text-[#121417]"
                        >
                          What do you need done?
                        </label>
                        <textarea
                          id="rider-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Preferred drop-off day, gears slipping, suspension check, or sizing question"
                          className="mt-1.5 w-full rounded-xl border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-sm text-[#121417] placeholder:text-[#8A8F98] focus:border-[#C84316] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C84316] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#AD3710] active:scale-[0.99]"
                      >
                        Prepare Booking Email
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      {submittedMailto && (
                        <div
                          role="status"
                          className="rounded-xl border border-[#C84316]/30 bg-[#FFF5F0] p-4 text-sm text-[#121417]"
                        >
                          <p className="font-semibold">
                            Your enquiry for {selectedService} ({selectedDiscipline.label}) is
                            ready.
                          </p>
                          <p className="mt-1 text-[#525862]">
                            Click below to open your email app addressed to{' '}
                            <span className="font-mono-tech">{SHOP_INFO.email}</span>, or call us
                            directly on{' '}
                            <a href={SHOP_INFO.phoneHref} className="font-semibold underline">
                              {SHOP_INFO.phoneDisplay}
                            </a>
                            .
                          </p>
                          <a
                            href={submittedMailto}
                            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#121417] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2A2F36]"
                          >
                            Open Email to Send
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-[#121417] py-10 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-white.webp"
                alt="DG Cycle Co"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-wide uppercase">DG Cycle Co</p>
                <p className="text-xs text-[#9DA5B0]">{SHOP_INFO.address}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-[#9DA5B0]">
              <a
                href={SHOP_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
              <a
                href={SHOP_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <span>&copy; {new Date().getFullYear()} DG Cycle Co</span>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <span>Website built by WebsiteOrderMate</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
