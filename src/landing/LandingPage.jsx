import React from "react";

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#what-we-test", label: "What we test" },
  { href: "#scans", label: "Scans" },
  { href: "#resources", label: "Resources" },
  { href: "#about", label: "About" },
];

const steps = [
  {
    title: "Choose Your Test & Book Your Appointment",
    body:
      "Find the lab test you need and schedule your appointment in just a few clicks. Whether it's for you or your entire team, our intuitive booking system keeps everyone on the same page.",
    active: true,
  },
  {
    title: "Attend Your Appointment",
    body:
      "Just show up at your scheduled time. We've handled the rest, so you can have a quick and comfortable experience at a certified lab.",
  },
  {
    title: "Get Your Results in 48 Hours",
    body:
      "Your personal results dashboard is ready in just two days. We deliver clear, easy-to-understand insights directly to you, so you can take informed action on your health.",
  },
  {
    title: "Monitor Your Health Over Time",
    body:
      "Go beyond a single snapshot. Our powerful, easy-to-use reports allow you to track key health metrics, compare results over time, and identify trends.",
  },
];

const whyItems = [
  {
    icon: "https://www.figma.com/api/mcp/asset/a7138a6d-a17a-43b7-a37f-7eff68cecfe1",
    title: "Hospital-Grade Technology",
    body:
      "Our facility is equipped with high-field 3T MRI and advanced lab instrumentation, providing 2x the detail of standard diagnostic centers.",
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/738fc16d-e3ee-4675-b8d0-47aaa986ddf3",
    title: "400+ Biomarker Precision",
    body:
      "From rare metabolic indicators to comprehensive hormone panels, we offer the most expansive diagnostic menu available at a single private location.",
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/ad63213c-ae1c-464e-aeb7-39f5e586f9c4",
    title: "Boutique Clinical Environment",
    body:
      "We have eliminated the traditional hospital waiting room, replacing it with a private, seamless experience designed for efficiency and patient comfort.",
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/7cd185b0-d859-4ad2-a30a-2a18b83f2c49",
    title: "Instant Digital Results",
    body:
      "Skip the paperwork with a secure health command center that tracks your longitudinal data and provides high-resolution imaging at your fingertips.",
  },
];

const testimonials = [
  {
    image: "https://www.figma.com/api/mcp/asset/d8646c95-51ba-4d9d-9b40-c03590a12926",
    name: "Alisa Hester",
    compact: true,
  },
  {
    image: "https://www.figma.com/api/mcp/asset/962adc53-ee95-4053-91dc-9d5da8912465",
    name: "Rich Wilson",
    quote:
      "I’ve never had an MRI feel this relaxed. The facility is spotless, the staff is incredible, and I was in and out in 40 minutes.",
    cursor: true,
  },
  {
    image: "https://www.figma.com/api/mcp/asset/e0c3b52f-f7eb-4a7e-81de-3f2896ff6d49",
    name: "Annie Stanley",
    compact: true,
  },
  {
    image: "https://www.figma.com/api/mcp/asset/d23a3b96-9cce-4cb4-ab01-d6685fcc1e70",
    name: "Johnny Bell",
    compact: true,
    cropped: true,
  },
];

const confidenceCards = [
  {
    photo: "https://www.figma.com/api/mcp/asset/5a2bf871-580f-4a60-8933-bab1a4f3689d",
    panel: "https://www.figma.com/api/mcp/asset/174ffa76-5706-4206-abc5-40bd7990b928",
    point: "https://www.figma.com/api/mcp/asset/0c9900f2-57fe-469d-84d8-96f99321fee6",
    line: "https://www.figma.com/api/mcp/asset/81810a7c-e27b-4b74-9359-97a17934ae02",
    segment: "https://www.figma.com/api/mcp/asset/e8bc4d20-7ce3-49fa-8fd1-04bb81cba934",
    name: "HDL cholesterol",
    value: "0.99",
    unit: "mmol/l",
    activeBar: 1,
    lineClass: "hdl-line",
    segmentClass: "hdl-segment",
    points: [
      { className: "p1", labelClass: "l1", label: "1.99" },
      { className: "p2", labelClass: "l2", label: "0.69" },
      { className: "p3", labelClass: "l3", label: "0.99" },
    ],
  },
  {
    photo: "https://www.figma.com/api/mcp/asset/b1256eb9-65ad-4bfa-8810-068dc504d70c",
    panel: "https://www.figma.com/api/mcp/asset/97284695-f3e0-4734-bda2-a68e93820587",
    point: "https://www.figma.com/api/mcp/asset/f66cb53c-d40a-4293-9f03-0cdf33e6111d",
    line: "https://www.figma.com/api/mcp/asset/43f8cf9c-95ef-4f8c-8927-71816fefd3ee",
    segment: "https://www.figma.com/api/mcp/asset/db9e7036-1569-44a5-8144-c9927c4aa2b7",
    name: "gGT",
    value: "1.1",
    unit: "μkat/l",
    activeBar: 0,
    lineClass: "ggt-line",
    segmentClass: "ggt-segment",
    points: [
      { className: "p1", labelClass: "l1 ggt-a", label: "0.80" },
      { className: "p2", labelClass: "l2 ggt-b", label: "0.58" },
      { className: "p4", labelClass: "l4 ggt-c", label: "1.1" },
    ],
  },
  {
    photo: "https://www.figma.com/api/mcp/asset/92508f77-05e3-4e5b-8806-31c2c1455f19",
    panel: "https://www.figma.com/api/mcp/asset/73717cf1-4d16-4e58-89de-ad885ea2df72",
    point: "https://www.figma.com/api/mcp/asset/c234e069-c137-4b93-8236-dc2c8be2fcd2",
    line: "https://www.figma.com/api/mcp/asset/d52bb683-d1b4-4c29-8318-d52c598bf1e7",
    segment: "https://www.figma.com/api/mcp/asset/9e7732c6-7ee0-4613-b54c-788a99c39b4a",
    name: "Albumin",
    value: "40.99",
    unit: "g/l",
    activeBar: 1,
    photoClass: "albumin-photo",
    lineClass: "albumin-line",
    segmentClass: "hdl-segment",
    points: [
      { className: "p1", labelClass: "l1 albumin-a", label: "60.00" },
      { className: "p2", labelClass: "l2 albumin-b", label: "29.69" },
      { className: "p3", labelClass: "l3 albumin-c", label: "40.99" },
    ],
  },
  {
    photo: "https://www.figma.com/api/mcp/asset/4f4b899c-f9d6-4b74-a757-a1671d118387",
    panel: "https://www.figma.com/api/mcp/asset/fa940477-8730-45f4-a0dc-59f7027a79f2",
    point: "https://www.figma.com/api/mcp/asset/e64d0263-dff5-4659-8475-cf41be505f1a",
    line: "https://www.figma.com/api/mcp/asset/e70be4bf-446c-47cb-b892-58c9e4da6585",
    segment: "https://www.figma.com/api/mcp/asset/8dc07004-cf42-473d-88a4-e8463f9daa89",
    name: "ALAT",
    value: "0.64",
    unit: "μkat/l",
    activeBar: 1,
    lineClass: "hdl-line",
    segmentClass: "hdl-segment",
    points: [
      { className: "p1", labelClass: "l1", label: "1.99" },
      { className: "p2", labelClass: "l2", label: "0.69" },
      { className: "p3", labelClass: "l3", label: "0.99" },
    ],
  },
];

const footerLinks = ["Overview", "Features", "Pricing", "Careers", "Help", "Privacy"];
const star = "https://www.figma.com/api/mcp/asset/3b1c34bc-116d-49c7-a5e6-ea349dfa26db";
const footerSocialLinks = [
  {
    href: "#",
    src: "https://www.figma.com/api/mcp/asset/f6ef9619-e0d4-4e51-b1f3-964f1836260b",
    alt: "X",
  },
  {
    href: "#",
    src: "https://www.figma.com/api/mcp/asset/3096960b-c82e-4a00-a8b4-681703877739",
    alt: "LinkedIn",
  },
  {
    href: "#",
    src: "https://www.figma.com/api/mcp/asset/b19947ee-59aa-4ef3-9f27-41d38080e03a",
    alt: "Facebook",
  },
  {
    href: "#",
    src: "https://www.figma.com/api/mcp/asset/73932720-6c62-4712-8db5-b812fccdf6b7",
    alt: "GitHub",
  },
  {
    href: "#",
    src: "https://www.figma.com/api/mcp/asset/4bb7ac43-8417-4de4-b82b-7a29a8345e75",
    alt: "Peace",
  },
  {
    href: "#",
    src: "https://www.figma.com/api/mcp/asset/862ccc99-2386-4117-b7a2-d7b85f6615e9",
    alt: "Dribbble",
  },
];

function Button({ children, className = "", icon, href = "#" }) {
  return (
    <a className={className} href={href}>
      {icon ? <img src={icon} alt="" /> : null}
      {children}
    </a>
  );
}

function Brand({ header = false }) {
  return (
    <a className="brand" href="#">
      <span className="brand-mark">
        <img src="https://www.figma.com/api/mcp/asset/917fd574-79cc-45d5-a042-d818506a6ded" alt="" />
      </span>
      <img
        className="brand-type"
        src={
          header
            ? "https://www.figma.com/api/mcp/asset/2a4e5b06-7748-4e99-b22f-f2d9c5987b5f"
            : "https://www.figma.com/api/mcp/asset/7978ad32-d801-437a-8b47-5402a6efad74"
        }
        alt="Novocare"
      />
    </a>
  );
}

function ConfidenceCard({
  photo,
  panel,
  point,
  line,
  segment,
  name,
  value,
  unit,
  activeBar,
  photoClass = "",
  lineClass,
  segmentClass,
  points,
}) {
  return (
    <article className="confidence-card">
      <img className={`confidence-photo ${photoClass}`.trim()} src={photo} alt="" />
      <div className="confidence-overlay">
        <img className="confidence-panel" src={panel} alt="" />
        <div className="confidence-copy">
          <p className="confidence-name">{name}</p>
          <strong className="confidence-value">{value}</strong>
          <p className="confidence-unit">{unit}</p>
        </div>
        <div className="confidence-chart">
          <div className="range-bars">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className={`range-bar ${activeBar === index ? "active" : ""}`.trim()}
              />
            ))}
          </div>
          <div className="range-copy">
            <span className="range-label top">ABOVE RANGE</span>
            <span className="range-label middle">IN RANGE</span>
            <span className="range-label bottom">BELOW RANGE</span>
          </div>
          <div className="chart-bands"></div>
          <img className={`chart-line ${lineClass}`} src={line} alt="" />
          <img className={`chart-segment ${segmentClass}`} src={segment} alt="" />
          {points.map((item) => (
            <div key={`${name}-${item.label}`} className="chart-point-wrap">
              <img className={`chart-point ${item.className}`} src={point} alt="" />
              <span className={`point-label ${item.labelClass}`}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="header-shell">
          <Brand header />
          <nav className="top-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="text-button" href="/signin">
              Log in
            </a>
            <Button className="primary-button small" href="/signup">
              Get started
            </Button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-background">
          <img src="https://www.figma.com/api/mcp/asset/0c9865ad-3209-41bb-a298-5357bc25edc1" alt="" />
          <div className="hero-overlay"></div>
          <div className="grid-mask"></div>
        </div>
        <div className="hero-panel">
          <h1>Take control of your health journey.</h1>
          <p>
            From advanced MRI imaging to comprehensive blood panels. Get hospital-grade diagnostics
            with a private, seamless experience.
          </p>
          <Button
            className="secondary-button with-icon"
            icon="https://www.figma.com/api/mcp/asset/98a3c3b8-6dbe-4ee9-91bd-45eff0897048"
          >
            <span>Book a test</span>
          </Button>
        </div>
      </section>

      <main>
        <section className="section how-it-works" id="how-it-works">
          <div className="section-heading left">
            <p className="eyebrow">How it works</p>
            <h2>
              <span>Your Path to Better Health,</span>
              <em>in 4 Simple Steps</em>
            </h2>
            <p className="lede">
              Spend smarter, lower your bills, get cashback on everything you buy, and unlock
              credit to grow your business.
            </p>
          </div>
          <div className="steps-layout">
            <div className="step-list">
              {steps.map((step) => (
                <article
                  key={step.title}
                  className={`step-item ${step.active ? "active" : ""}`.trim()}
                >
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
            <div className="calendar-card">
              <div className="calendar-row">
                {[
                  ["Mon", "6"],
                  ["Tue", "7"],
                  ["Wed", "8"],
                  ["Thur", "9"],
                  ["Fri", "10"],
                  ["Sat", "11"],
                  ["Sun", "12"],
                ].map(([day, date]) => (
                  <div key={day} className={day === "Fri" ? "selected" : ""}>
                    <span>{day}</span>
                    <strong>{date}</strong>
                  </div>
                ))}
              </div>
              <div className="time-row">
                {["08:00am", "08:15am", "08:30am", "08:45am"].map((time) => (
                  <span key={time} className={time === "08:15am" ? "selected" : ""}>
                    {time}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section confidence-strip" id="what-we-test">
          <div className="section-heading center compact">
            <h2>
              <span>Take control of your health with</span>
              <em>confidence.</em>
            </h2>
          </div>
          <div className="confidence-grid">
            {confidenceCards.map((card) => (
              <ConfidenceCard key={card.name} {...card} />
            ))}
          </div>
        </section>

        <section className="section biomarkers" id="scans">
          <div className="section-heading center">
            <h2>
              <span>400+ Biomarkers.</span>
              <em>One Complete Picture</em>
            </h2>
            <p className="lede narrow">
              Stop guessing and start knowing. From advanced metabolic panels to deep-tissue MRI
              imaging, Novo Care provides the high-fidelity data you need to own your health
              trajectory.
            </p>
          </div>
          <div className="biomarker-layout">
            <div className="biomarker-column">
              <article className="metric-copy">
                <h3>Sexual Health</h3>
                <p className="count">26 Biomarkers</p>
                <p>Total Testosterone</p>
                <p>Estradiol (Estrogen)</p>
                <p>Progesterone</p>
                <p>Luteinizing Hormone</p>
                <p>DHEA-S</p>
              </article>
              <article className="metric-copy">
                <h3>Women&apos;s Health</h3>
                <p className="count">30 Biomarkers</p>
                <p>FSH (Follicle-Stimulating Hormone)</p>
                <p>Insulin (Fasting)</p>
                <p>Ferritin</p>
                <p>Thyroid-Stimulating Hormone (TSH)</p>
                <p>CA-125</p>
              </article>
            </div>
            <div className="insight-cards">
              <div className="chart-card">
                <p>Result over time</p>
                <img src="https://www.figma.com/api/mcp/asset/905c92fa-74bf-420e-ad43-727c7d359ec0" alt="" />
              </div>
              <div className="gauge-card">
                <img src="https://www.figma.com/api/mcp/asset/9efc219d-afed-43b0-9185-21a64f2ff9af" alt="" />
                <img src="https://www.figma.com/api/mcp/asset/f5dbf85c-10e4-4782-842f-87228b87228a" alt="" />
                <img src="https://www.figma.com/api/mcp/asset/ab8ecdeb-aa68-4d4d-b22f-7b7d74840a29" alt="" />
                <div className="gauge-label">
                  <span>Results</span>
                  <strong>10</strong>
                </div>
              </div>
            </div>
            <div className="biomarker-column">
              <article className="metric-copy">
                <h3>Men&apos;s Health</h3>
                <p className="count">18 Biomarkers</p>
                <p>PSA (Prostate-Specific Antigen)</p>
                <p>Free Testosterone</p>
                <p>Apolipoprotein B (ApoB)</p>
                <p>Liver Panel (ALT/AST)</p>
                <p>SHBG (Sex Hormone-Binding Globulin)</p>
              </article>
              <article className="metric-copy">
                <h3>General Health</h3>
                <p className="count">160+ Biomarkers</p>
                <p>HbA1c</p>
                <p>hs-CRP</p>
                <p>Lipid Profile</p>
                <p>eGFR (Estimated Glomerular Filtration Rate)</p>
              </article>
            </div>
          </div>
          <div className="cta-banner">
            <div>
              <h3>Clinical excellence, simplified.</h3>
              <p>
                No complex hospital systems. No long wait times. Just the precise data you need to
                live better.
              </p>
            </div>
            <div className="banner-actions">
              <Button className="secondary-button">Start testing</Button>
              <Button className="primary-button">See all test</Button>
            </div>
          </div>
        </section>

        <section className="section why-choose" id="about">
          <div className="section-heading left">
            <p className="eyebrow">Who we are</p>
            <h2>
              <span>Why Choose</span>
              <em>NovoCare?</em>
            </h2>
            <p className="lede">Advanced Diagnostics. Human-Centered Care.</p>
          </div>
          <div className="why-layout">
            <div className="why-list">
              {whyItems.map((item) => (
                <article key={item.title} className="why-item">
                  <span className="why-icon">
                    <span className="why-icon-core">
                      <img src={item.icon} alt="" />
                    </span>
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
            <img
              className="why-photo"
              src="https://www.figma.com/api/mcp/asset/1db42d55-bd52-4919-8441-615fa3fe0dcb"
              alt="NovoCare clinical environment"
            />
          </div>
        </section>

        <section className="section testimonials" id="resources">
          <div className="section-heading left">
            <h2>
              <span>Hospital-grade tech.</span>
              <em>Boutique service.</em>
            </h2>
            <p className="lede narrow-left">
              Why patients trust our facility for the most detailed health snapshots available
              today.
            </p>
          </div>
          <div className="testimonial-row">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className={`testimonial-card ${item.cropped ? "cropped" : ""}`.trim()}
              >
                <img src={item.image} alt="" />
                <div className={`testimonial-panel ${item.compact ? "compact" : "quote"}`.trim()}>
                  {item.quote ? <p>{item.quote}</p> : null}
                  <div className="stars">
                    {Array.from({ length: 5 }, (_, index) => (
                      <img key={`${item.name}-${index}`} className="star-icon" src={star} alt="" />
                    ))}
                  </div>
                  <h3>{item.name}</h3>
                </div>
                {item.cursor ? (
                  <span className="cursor-mark">
                    <img
                      className="cursor-outline"
                      src="https://www.figma.com/api/mcp/asset/0ba9aafa-cd1e-4eb4-b256-28ef5435a470"
                      alt=""
                    />
                    <img
                      className="cursor-fill"
                      src="https://www.figma.com/api/mcp/asset/941fd04d-4b98-4634-90d2-06eda10a1cad"
                      alt=""
                    />
                  </span>
                ) : null}
              </article>
            ))}
          </div>
          <div className="testimonial-arrows">
            <button type="button" aria-label="Previous testimonial">
              &#8592;
            </button>
            <button type="button" aria-label="Next testimonial">
              &#8594;
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <h2>No long-term contracts. No catches. Simple.</h2>
          <p>Start your 30-day free trial. Cancel anytime.</p>
          <div className="footer-cta">
            <Button
              className="footer-demo-button with-icon"
              icon="https://www.figma.com/api/mcp/asset/e58bca97-6d48-492b-aa65-c851495d655f"
            >
              <span>View demo</span>
            </Button>
            <Button className="footer-start-button" href="/signup">
              Get started
            </Button>
          </div>
        </div>
        <div className="footer-main">
          <div className="footer-branding">
            <a className="footer-brand" href="#">
              <span className="brand-mark">
                <img src="https://www.figma.com/api/mcp/asset/cd2eadad-fdee-42ef-b148-b5c606c4da64" alt="" />
              </span>
              <img
                className="brand-type"
                src="https://www.figma.com/api/mcp/asset/c2278b71-171a-42cb-bb0a-68e52db4e18d"
                alt="Novocare"
              />
            </a>
            <p>Design amazing digital experiences that create more happy in the world.</p>
            <nav className="footer-links" aria-label="Footer">
              {footerLinks.map((label) => (
                <a key={label} href="#">
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="store-links">
            <p>Get the app</p>
            <div className="store-badge-stack">
              <a className="store-badge app-store" href="#" aria-label="Download on the App Store">
                <img
                  className="store-apple-logo"
                  src="https://www.figma.com/api/mcp/asset/2158f8d8-e5c6-4cd3-bd78-8005c2a30526"
                  alt=""
                />
                <img
                  className="store-app-line1"
                  src="https://www.figma.com/api/mcp/asset/fea5ca71-028c-4761-acdf-45fc70dfaadd"
                  alt=""
                />
                <img
                  className="store-app-line2"
                  src="https://www.figma.com/api/mcp/asset/89f19edc-e9a7-4066-89be-e18f1e45e17a"
                  alt="App Store"
                />
              </a>
              <a className="store-badge play-store" href="#" aria-label="Get it on Google Play">
                <img
                  className="store-play-logo"
                  src="https://www.figma.com/api/mcp/asset/e832a0a9-6509-40f7-b84b-155ed850a053"
                  alt=""
                />
                <img
                  className="store-play-line1"
                  src="https://www.figma.com/api/mcp/asset/bfca70c1-14a6-48d3-b763-cad02d227fc0"
                  alt=""
                />
                <img
                  className="store-play-line2"
                  src="https://www.figma.com/api/mcp/asset/af0fe87a-b342-485f-aacd-383f6656efdc"
                  alt="Google Play"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2077Novocare. All rights reserved.</p>
          <div className="socials" aria-label="Social links">
            {footerSocialLinks.map((item) => (
              <a key={item.alt} className="social-link" href={item.href} aria-label={item.alt}>
                <img src={item.src} alt="" />
              </a>
            ))}
            <a className="social-link social-composite" href="#" aria-label="Layers">
              <img
                className="social-part part-a"
                src="https://www.figma.com/api/mcp/asset/dbcc6095-e8d0-407c-b278-493755c5f87f"
                alt=""
              />
              <img
                className="social-part part-b"
                src="https://www.figma.com/api/mcp/asset/cd218530-5f71-475c-81ac-ce1ca79409db"
                alt=""
              />
              <img
                className="social-part part-c"
                src="https://www.figma.com/api/mcp/asset/e552078e-357d-4867-bd19-347fd43728f8"
                alt=""
              />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
