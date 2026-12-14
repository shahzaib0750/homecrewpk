
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import { business, services } from "./config/business";

/* FAQ DATA */

const faqs = [
  {
    question: "Which areas do you serve?",
    answer:
      "HomeCrewPK serves customers across Islamabad and Rawalpindi. Share your sector or area with us on WhatsApp to confirm service availability.",
  },
  {
    question: "How can I get a service quote?",
    answer:
      "Choose your service and submit the booking form. Your details will open in WhatsApp so our team can discuss your requirements and provide a quote.",
  },
  {
    question: "Do you offer same-day appointments?",
    answer:
      "Appointment availability depends on the service and your location. Contact us on WhatsApp to discuss your preferred date and time.",
  },
  {
    question: "Do I need to pay online?",
    answer:
      "No online payment is required through this website. Our team will discuss the service, quote and payment arrangements with you.",
  },
  {
    question: "Can I request more than one service?",
    answer:
      "Yes. Mention the additional services in the booking form or WhatsApp message and our team will help coordinate your request.",
  },
];

/* BENEFITS DATA */

const benefits = [
  {
    icon: ShieldCheck,
    title: "Care you can count on",
    text: "We focus on thoughtful service and treating your home with care.",
  },
  {
    icon: Clock3,
    title: "Convenient scheduling",
    text: "Tell us when you need help and we'll discuss an appointment that works.",
  },
  {
    icon: Sparkles,
    title: "One place for your home",
    text: "From cleaning to appliance maintenance, find everyday home services in one place.",
  },
];

/* SHARED COMPONENTS */

function WhatsAppLink({
  children,
  className = "",
  message = "Hello HomeCrewPK! I would like to know more about your services.",
}) {
  const url = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className={className}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

/* HEADER */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
          aria-label="HomeCrewPK home"
        >
          <span className="brand-mark">
            <Sparkles size={21} strokeWidth={1.8} />
          </span>

          <span className="brand-name">
            homecrew<span>pk</span>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/services" onClick={closeMenu}>
            Our services
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About us
          </NavLink>

          <NavLink to="/how-it-works" onClick={closeMenu}>
            How it works
          </NavLink>

          <NavLink to="/faqs" onClick={closeMenu}>
            FAQs
          </NavLink>

          <Link
            to="/contact"
            className="button button-dark nav-cta"
            onClick={closeMenu}
          >
            Get a quote <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

/* HOME HERO */

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-dot" />
            HOME SERVICES IN ISLAMABAD & RAWALPINDI
          </div>

          <h1>
            A little more care for <em>the place</em> you call home.
          </h1>

          <p className="hero-description">
            From a fresher living room to a home appliance that works just
            right, we're here to make taking care of home a little easier.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="button button-dark">
              Request a quote <ArrowRight size={17} />
            </Link>

            <Link to="/services" className="text-link">
              Explore our services <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="hero-note">
            <span className="hero-note-icon">
              <MapPin size={16} />
            </span>
            Proudly serving Islamabad and Rawalpindi
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90"
            alt="Bright and comfortable living room"
          />

          <div className="hero-image-caption">
            <span className="caption-icon">
              <Sparkles size={18} />
            </span>

            <div>
              <strong>A home that feels like home.</strong>
              <span>Thoughtful care, all in one place.</span>
            </div>
          </div>

          <div className="hero-image-index">
            01 <span>/</span> HOME CARE
          </div>
        </div>
      </div>

      <div className="hero-bottom container">
        <span>MADE FOR THE WAY YOU LIVE</span>
        <span className="hero-bottom-line" />
        <span>YOUR HOME. OUR CREW.</span>
      </div>
    </section>
  );
}

/* SERVICE CARD */

function ServiceCard({ service, index }) {
  return (
    <article className="service-card">
      <Link
        to="/contact"
        state={{ service: service.name }}
        className="service-image"
        aria-label={`Request ${service.name}`}
      >
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
        />

        <span className="service-number">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="service-arrow">
          <ArrowUpRight size={19} />
        </span>
      </Link>

      <div className="service-info">
        <span className="service-category">
          {service.category}
        </span>

        <h3>{service.name}</h3>

        <p>{service.description}</p>

        <Link
          to="/contact"
          state={{ service: service.name }}
          className="service-cta"
        >
          Request a quote <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

/* SERVICES PAGE */

function ServicesPage() {
  return (
    <section className="section services-section">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT WE CAN HELP WITH"
          title={
            <>
              Good care for every
              <br />
              corner of your home.
            </>
          }
          description="From professional cleaning to appliance maintenance, find the help your home needs."
        />

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ABOUT SECTION */

function About() {
  return (
    <section className="section about-section">
      <div className="container about-grid">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
            alt="Warm and welcoming modern home interior"
            loading="lazy"
          />

          <div className="about-stamp">
            <Sparkles size={22} />
            <span>
              HOME
              <br />
              CARE
            </span>
          </div>
        </div>

        <div className="about-copy">
          <SectionHeading
            eyebrow="A LITTLE ABOUT US"
            title={
              <>
                Home feels better
                <br />
                when it's cared for.
              </>
            }
          />

          <p>
            Home is where life happens. It's where you unwind, gather,
            recharge and make memories. Keeping it in good shape shouldn't
            feel like another full-time job.
          </p>

          <p>
            HomeCrewPK brings cleaning and home appliance services together,
            making it easier to find the help your space needs.
          </p>

          <Link to="/contact" className="button button-dark">
            Get in touch <ArrowRight size={17} />
          </Link>

          <div className="about-location">
            <MapPin size={17} />
            <span>Here for homes in Islamabad & Rawalpindi</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* BENEFITS */

function Benefits() {
  return (
    <section className="section benefits-section">
      <div className="container">
        <SectionHeading
          eyebrow="THE HOME CREW DIFFERENCE"
          title={
            <>
              Home care, made
              <br />
              a little more simple.
            </>
          }
          description="A more convenient way to look after the place that matters most."
        />

        <div className="benefits-grid">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <article className="benefit-card" key={title}>
              <span className="benefit-index">
                0{index + 1}
              </span>

              <div className="benefit-icon">
                <Icon size={23} strokeWidth={1.6} />
              </div>

              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* HOW IT WORKS */

function HowItWorks() {
  const steps = [
    [
      "01",
      "Choose what you need",
      "Pick a cleaning or appliance service that suits your home.",
    ],
    [
      "02",
      "Send us your request",
      "Share your details and preferred time through our booking form.",
    ],
    [
      "03",
      "Let's make a plan",
      "We'll connect on WhatsApp to discuss availability and your quote.",
    ],
  ];

  return (
    <section className="section process-section">
      <div className="container">
        <div className="process-heading">
          <SectionHeading
            eyebrow="A SIMPLE WAY TO GET STARTED"
            title={
              <>
                Three little steps.
                <br />
                One happier home.
              </>
            }
          />

          <p>
            No complicated process. Just tell us what you need and we'll
            take it from there.
          </p>
        </div>

        <div className="process-grid">
          {steps.map(([number, title, description]) => (
            <article className="process-step" key={number}>
              <span className="process-number">{number}</span>
              <div className="process-line" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* BOOKING FORM */

function BookingForm({ initialService = "" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: initialService,
    city: "",
    area: "",
    address: "",
    date: "",
    time: "",
    details: "",
  });

  const [error, setError] = useState("");

  const update = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

    setError("");
  };

  const submit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.service ||
      !form.city ||
      !form.area.trim()
    ) {
      setError(
        "Please complete your name, phone, service, city and area."
      );
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }

    const message = [
      "Hello HomeCrewPK! I'd like to request a service quote.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      `City: ${form.city}`,
      `Area / Sector: ${form.area}`,
      `Address: ${form.address || "Not provided"}`,
      `Preferred date: ${form.date || "Flexible"}`,
      `Preferred time: ${form.time || "Flexible"}`,
      `Additional details: ${form.details || "None"}`,
    ].join("\n");

    const url = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section booking-section" id="booking">
      <div className="container booking-grid">
        <div className="booking-intro">
          <span className="eyebrow">
            LET'S TALK ABOUT YOUR HOME
          </span>

          <h2>
            Tell us what
            <br />
            your home <em>needs.</em>
          </h2>

          <p>
            Share a few details and we'll connect with you on WhatsApp
            to discuss your request and provide a quote.
          </p>

          <div className="booking-points">
            <div><CheckCircle2 size={18} /> No obligation to book</div>
            <div><CheckCircle2 size={18} /> Discuss your quote directly</div>
            <div><CheckCircle2 size={18} /> Serving Islamabad & Rawalpindi</div>
          </div>

          <div className="booking-direct">
            <span>Prefer to chat directly?</span>

            <WhatsAppLink className="booking-direct-link">
              <MessageCircle size={18} />
              Message us on WhatsApp
              <ArrowUpRight size={16} />
            </WhatsAppLink>
          </div>
        </div>

        <form className="booking-form" onSubmit={submit}>
          <div className="form-heading">
            <span className="eyebrow">SERVICE ENQUIRY</span>
            <h3>Request your quote</h3>
            <p>Fields marked with * are required.</p>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Your name *</span>
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="e.g. Ali Khan"
                autoComplete="name"
                required
              />
            </label>

            <label className="form-field">
              <span>Phone number *</span>
              <input
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="03XX XXXXXXX"
                inputMode="tel"
                autoComplete="tel"
                required
              />
            </label>

            <label className="form-field full-field">
              <span>What service do you need? *</span>
              <select
                name="service"
                value={form.service}
                onChange={update}
                required
              >
                <option value="">Choose a service</option>

                {services.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>City *</span>
              <select
                name="city"
                value={form.city}
                onChange={update}
                required
              >
                <option value="">Choose city</option>

                {business.cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Area / Sector *</span>
              <input
                name="area"
                value={form.area}
                onChange={update}
                placeholder="e.g. F-10, Bahria Town"
                required
              />
            </label>

            <label className="form-field full-field">
              <span>Complete address</span>
              <input
                name="address"
                value={form.address}
                onChange={update}
                placeholder="Street, house or apartment number"
                autoComplete="street-address"
              />
            </label>

            <label className="form-field">
              <span>Preferred date</span>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={update}
                min={new Date().toLocaleDateString("en-CA")}
              />
            </label>

            <label className="form-field">
              <span>Preferred time</span>
              <select
                name="time"
                value={form.time}
                onChange={update}
              >
                <option value="">Flexible</option>
                <option>Morning (9 AM – 12 PM)</option>
                <option>Afternoon (12 PM – 4 PM)</option>
                <option>Evening (4 PM – 7 PM)</option>
              </select>
            </label>

            <label className="form-field full-field">
              <span>Anything else we should know?</span>
              <textarea
                name="details"
                value={form.details}
                onChange={update}
                rows="3"
                placeholder="Tell us a little about what you need..."
              />
            </label>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="button button-dark form-submit"
            type="submit"
          >
            Send request on WhatsApp <ArrowUpRight size={17} />
          </button>

          <p className="form-disclaimer">
            Your request will open in WhatsApp. You can review the
            message before sending it.
          </p>
        </form>
      </div>
    </section>
  );
}

/* FAQ */

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        <div>
          <SectionHeading
            eyebrow="GOOD TO KNOW"
            title={
              <>
                A few things
                <br />
                you might be wondering.
              </>
            }
            description="Have another question? We're just a WhatsApp message away."
          />

          <WhatsAppLink className="text-link faq-contact">
            Ask us a question <ArrowUpRight size={17} />
          </WhatsAppLink>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article
              className={`faq-item ${active === index ? "active" : ""}`}
              key={faq.question}
            >
              <button
                className="faq-question"
                onClick={() =>
                  setActive(active === index ? -1 : index)
                }
                aria-expanded={active === index}
              >
                <span>{faq.question}</span>
                <ChevronDown size={19} />
              </button>

              {active === index && (
                <p className="faq-answer">{faq.answer}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FINAL CTA */

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
        <div>
          <span className="eyebrow">
            A LITTLE HELP GOES A LONG WAY
          </span>

          <h2>
            Let's make home
            <br />
            <em>feel even better.</em>
          </h2>
        </div>

        <Link to="/contact" className="button button-light">
          Request a quote <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}

/* HOME PAGE */

function HomePage() {
  const priorityDefinitions = [
    {
      label: "Washing Machine Repair",
      matches: ["washing machine repair", "washing machine"],
    },
    {
      label: "Deep House Cleaning",
      matches: ["deep house cleaning", "deep cleaning"],
    },
    {
      label: "AC Repair & Maintenance",
      matches: ["ac repair & maintenance", "ac repair", "air conditioner repair"],
    },
  ];

  const priorityServices = priorityDefinitions
    .map(({ matches }) =>
      services.find((service) =>
        matches.some((match) =>
          service.name.toLowerCase().trim().includes(match)
        )
      )
    )
    .filter(Boolean);

  const priorityIds = new Set(priorityServices.map((service) => service.id));
  const additionalServices = services.filter(
    (service) => !priorityIds.has(service.id)
  );

  return (
    <>
      <Hero />

      <div className="trust-strip">
        <div className="container trust-strip-inner">
          <span>THOUGHTFUL HOME CARE</span>
          <span>ISLAMABAD</span>
          <span>RAWALPINDI</span>
          <span>BOOK DIRECTLY ON WHATSAPP</span>
        </div>
      </div>

      <section className="section services-section priority-services-section">
        <div className="container">
          <div className="services-heading-row">
            <SectionHeading
              eyebrow="OUR PRIORITY SERVICES"
              title={
                <>
                  The right care for
                  <br />
                  your everyday home.
                </>
              }
              description="Start with the services homeowners need most. Get help with appliance repairs and a deeper, more comfortable clean."
            />

            <Link
              to="/services"
              className="text-link desktop-service-link"
            >
              Explore all services <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="services-grid priority-services-grid">
            {priorityServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>

          {priorityServices.length === 0 && (
            <p className="service-data-warning">
              Priority services could not be matched. Please check the service
              names in src/config/business.js.
            </p>
          )}

          {additionalServices.length > 0 && (
            <div className="additional-services">
              <div className="additional-services-heading">
                <div>
                  <span className="eyebrow">MORE WAYS WE CAN HELP</span>
                  <h3>More care for every corner.</h3>
                  <p>Explore our other cleaning and home appliance services.</p>
                </div>
                <Link to="/services" className="text-link">
                  View all services <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="services-grid additional-services-grid">
                {additionalServices.map((service, index) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    index={index + priorityServices.length}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="services-mobile-link">
            <Link to="/services" className="button button-outline">
              View all services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <About />
      <Benefits />

      <section className="section process-section">
        <div className="container">
          <div className="process-heading">
            <SectionHeading
              eyebrow="A SIMPLE WAY TO GET STARTED"
              title={
                <>
                  Three little steps.
                  <br />
                  One happier home.
                </>
              }
            />

            <p>
              No complicated process. Just tell us what you need and
              we'll take it from there.
            </p>
          </div>

          <div className="process-grid">
            {[
              ["01", "Choose what you need", "Pick a cleaning or appliance service that suits your home."],
              ["02", "Send us your request", "Share your details and preferred time through our booking form."],
              ["03", "Let's make a plan", "We'll connect on WhatsApp to discuss availability and your quote."],
            ].map(([number, title, description]) => (
              <article className="process-step" key={number}>
                <span className="process-number">{number}</span>
                <div className="process-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <FinalCTA />
    </>
  );
}

/* ABOUT PAGE */

function AboutPage() {
  return (
    <>
      <About />
      <Benefits />
      <FinalCTA />
    </>
  );
}

/* HOW IT WORKS PAGE */

function HowItWorksPage() {
  return (
    <>
      <HowItWorks />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="READY TO GET STARTED?"
            title="Your next step is simple."
            description="Tell us what your home needs and our team will help you plan the service."
          />

          <Link to="/contact" className="button button-dark">
            Request a quote <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

/* FAQ PAGE */

function FAQsPage() {
  return (
    <>
      <FAQ />
      <FinalCTA />
    </>
  );
}

/* CONTACT PAGE */

function ContactPage() {
  const location = useLocation();
  const selectedService = location.state?.service || "";

  return (
    <>
      <BookingForm
        key={selectedService}
        initialService={selectedService}
      />
    </>
  );
}

/* FOOTER */

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">
              <Sparkles size={21} />
            </span>

            <span className="brand-name">
              homecrew<span>pk</span>
            </span>
          </Link>

          <p>
            Thoughtful cleaning and home care services for the
            spaces you love.
          </p>

          <span className="footer-tagline">
            YOUR HOME. OUR CREW.
          </span>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Our services</Link>
          <Link to="/about">About us</Link>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/faqs">FAQs</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h4>Our services</h4>

          {services.slice(0, 5).map((service) => (
            <Link
              to="/contact"
              state={{ service: service.name }}
              key={service.id}
            >
              {service.name}
            </Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h4>Get in touch</h4>

          <span>
            <MapPin size={16} />
            Islamabad & Rawalpindi
          </span>

          <WhatsAppLink>
            <MessageCircle size={16} />
            Chat on WhatsApp
          </WhatsAppLink>

          <Link to="/contact">
            <Phone size={16} />
            Request a quote
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} HomeCrewPK. All rights reserved.
        </span>

        <span>Made with care for your home.</span>
      </div>
    </footer>
  );
}

/* FLOATING WHATSAPP BUTTON */

function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      className="floating-whatsapp"
      message="Hello HomeCrewPK! I have an enquiry about your home services."
    >
      <MessageCircle size={22} />
      <span>Chat with us</span>
    </WhatsAppLink>
  );
}

/* MAIN WEBSITE LAYOUT */

function SiteLayout() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

/* APP ENTRY */

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}