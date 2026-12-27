"use client";

import Image from "next/image";
import { useState } from "react";

const consultationEmail =
  "mailto:ackshat.tiwari2@gmail.com?subject=Free%2030-minute%20consultation&body=Hi%20Ackshat%2C%0D%0A%0D%0AI%27d%20like%20to%20schedule%20a%20free%2030-minute%20consultation.%20Some%20times%20that%20work%20for%20me%20are%3A%0D%0A%0D%0AI%27ll%20attach%20supporting%20materials%20about%20my%20child%27s%20extracurricular%20activities%20(ECs).";

const timeline = [
  
  {
    title: "Free Consultation",
    description: "Our team can understand where you stand and provide personalized support",
  },
  {
    title: "Weekly Follow-up",
    description: "Track progress, evaluate standing, and provide a personalized plan. No need to remember, we'll follow up",
  },
  {
    title: "Practice Tests / Essay Prompts",
    description: "We provide drills to mock the real exam.",
  },
  {
    title: "Exam Day",
    description: "You'll take the exam. Good Luck!",
  },
];

const questions = [
  {
    question: "Who is conducting the classes for NOVA Magnet Guide?",
    answer:
      "Ackshat Tiwari is conducting the classes. He is an Academies of Loudoun student who got into both ACL and TJHSST.",
  },
  {
    question: "Who is eligible for taking these classes?",
    answer:
      "Anyone who wants to get into these schools can sign up. However, grades 6 - 9 is recommended for profile building, and test prep.",
  },
  {
    question: "Is this free?",
    answer:
      "Yes, the services offered by NOVA MAgnet guide is free of charge. ",
  },
  {
    question: "Is my child guaranteed to get selected into the program of his / her choice?",
    answer:
      "Although we make it easier for students to get selected, please note that there are no guarantees. ",
  },
  { 
    question: "How does the free consultation work?",
    answer:
      "Email ackshat.tiwari2@gmail.com to arrange a free 30-minute consultation. Include times that work for you, and attach any supporting materials about your child's extracurricular activities (ECs).",
  },
];

const schoolFacts = {
  tjhsst: [
    ["Admissions process", "Holistic review; admission by application"],
    ["Application components", "Core GPA, Student Portrait Sheet, problem-solving essay"],
    ["Program focus", "STEM curriculum, research, and technology"],
    ["Location", "Alexandria, Virginia"],
    ["Size", "2,109 students (2026–27 profile)"],
  ],
  academies: [
    ["Admissions process", "Managed by LCPS Admissions & Outreach"],
    ["Application components", "AOS and AET Applications: STEM critical thinking MCQ, scientific thinking essay. MATA: lottery-based"],
    ["Program focus", "Science, engineering, and advanced technical programs"],
    ["Location", "Leesburg, Virginia"],
    ["Size", "Approximately 2,000 students"],
  ],
} satisfies Record<string, [string, string][]>;

const schoolSources = {
  tjhsst: [
    {
      label: "TJHSST freshman admissions",
      href: "https://www.fcps.edu/about-fcps/registration/tjhsst-admissions/freshman-application-process",
    },
    {
      label: "TJHSST academics",
      href: "https://tjhsst.fcps.edu/academics",
    },
    {
      label: "TJHSST school profile",
      href: "https://schoolprofiles.fcps.edu/schlprfl/f?p=108%3A50%3A%3A%3A%3A%3AP0_CURRENT_SCHOOL_ID%3A300",
    },
  ],
  academies: [
    {
      label: "Academies of Loudoun Admissions & Outreach",
      href: "https://www.lcps.org/o/dtl/page/academies-of-loudoun-admissions-and-outreach",
    },
    {
      label: "Academies of Loudoun",
      href: "https://www.lcps.org/o/acl",
    },
    {
      label: "Academies of Loudoun academics",
      href: "https://www.lcps.org/o/acl/page/academics",
    },
  ],
}



function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-label">
      <span>{children}</span>
    </div>
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}`} href="#top" aria-label="NOVA Magnet Guide, back to top">
      <Image
        className="brand-logo"
        src="/nova-magnet-guide-logo.png"
        alt=""
        width={54}
        height={54}
        priority={!footer}
      />
      <span className="brand-name">
        <strong>NOVA</strong>
        <span>Magnet Guide</span>
      </span>
    </a>
  );
}



function SchoolCard({
  monogram,
  name,
  description,
  facts,
  sources,
}: {
  monogram: string;
  name: string;
  description: string;
  facts: [string, string][];
  sources: { label: string; href: string }[];
}) {
  return (
    <article className="school-card">
      <div className="school-card-top">
        <span className="school-monogram">{monogram}</span>
        <span className="overview-badge">SCHOOL OVERVIEW</span>
      </div>
      <h3>{name}</h3>
      <p className="school-description">{description}</p>
      <div className="facts">
        <h4>Key Facts</h4>
        {facts.map(([label, value]) => (
          <div className="fact-row" key={label}>
            <span>{label}</span>
            <span>{value}</span>
          </div>
        ))}
      </div>
      <div className="school-sources">
        <h4>Official sources</h4>
        <ul>
          {sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noreferrer">
                {source.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Home() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav
            className={`main-nav${menuOpen ? " nav-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a href="#timeline" onClick={closeMenu}>Timeline</a>
            <a href="#compare" onClick={closeMenu}>Compare</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a className="button button-primary nav-cta" href="#consultation" onClick={closeMenu}>
              Free Consultation <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <SectionLabel number="01">ADMISSIONS GUIDE</SectionLabel>
            <h1>
              Free Guidance and Mentorship for <span>TJHSST</span> and {" "}
              <span>Academies of Loudoun</span> Admission Exams. 
            </h1>
            <p className="hero-description">
              Created by an ACL alumni, Nova Magnet Guide serves
              as a free alternative to expensive tuition, helping
              students prepare for these exams. 
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={consultationEmail}>
                Email to schedule a free 30-minute consultation <span aria-hidden="true">→</span>
              </a>
              <a className="button button-primary" href="https://instagram.com/novamagnetguide/">
                Follow on Instagram <span aria-hidden="true">→</span>
              </a>
              <a className="button button-outline" href="https://tiktok.com/@novamagnetguide">
                Follow on Tiktok <span aria-hidden="true">→</span>
              </a>
            </div>
            
          </div>
          <div className="hero-visuals" aria-label="The two schools">
            <figure className="hero-image">
              <Image
                src="/tjhsst-building.png"
                alt="Exterior of Thomas Jefferson High School for Science and Technology"
                width={678}
                height={445}
                priority
              />
            </figure>
            <figure className="hero-image">
              <Image
                src="/academies-of-loudoun-building.png"
                alt="Exterior of the Academies of Loudoun"
                width={638}
                height={374}
              />
            </figure>
          </div>
        </section>

        <section className="timeline-section" id="timeline">
          <div className="section-shell section-block">
            <SectionLabel number="02">OUR PLANNED TIMELINE</SectionLabel>
            <div className="section-heading">
              <h2>Our Teaching Plan</h2>
              <p>
                This is the rough structure we'll take to guide your student. This can vary, depending on individual needs. 
              </p>
            </div>
            <div className="timeline-scroll" aria-label="Six-step application timeline">
              <ol className="timeline-list">
                {timeline.map((item, index) => (
                  <li className="timeline-item" key={item.title}>
                    <div className="timeline-marker">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <span className="timeline-date"> </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="scroll-hint">Scroll to explore the full timeline <span aria-hidden="true">→</span></p>
          </div>
        </section>

        <section className="compare-section section-shell section-block" id="compare">
          <SectionLabel number="03">SCHOOL COMPARISON</SectionLabel>
          <div className="section-heading">
            <h2>Compare the pathways.</h2>
            <p>
              Review each program side by side, then confirm the details for the
              current admissions cycle.
            </p>
          </div>
          <div className="school-grid">
            <SchoolCard
              monogram="TJ"
              name="Thomas Jefferson High School for Science and Technology"
              description="A focused overview of the application pathway, academic emphasis, and considerations for prospective applicants."
              facts={schoolFacts.tjhsst}
              sources={schoolSources.tjhsst}
            />
            <SchoolCard
              monogram="AOL"
              name="Academies of Loudoun"
              description="A focused overview of program options, the application pathway, and considerations for prospective applicants."
              facts={schoolFacts.academies}
              sources={schoolSources.academies}
            />
          </div>
        </section>

        <section className="faq-section section-shell section-block" id="faq">
          <div className="faq-intro">
            <SectionLabel number="04">FREQUENTLY ASKED QUESTIONS</SectionLabel>
            <h2>FAQ</h2>
            <p>Commonly asked questions about our consulting</p>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => {
              const isOpen = activeQuestion === index;
              const answerId = `faq-answer-${index + 1}`;
              return (
                <article className={`faq-item${isOpen ? " faq-open" : ""}`} key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setActiveQuestion(isOpen ? null : index)}
                    >
                      <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="faq-question">{item.question}</span>
                      <span className="faq-symbol" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                    </button>
                  </h3>
                  <div className="faq-answer" id={answerId} hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="consultation-section" id="consultation">
          <div className="section-shell consultation-inner">
            <SectionLabel number="05">FREE CONSULTATION</SectionLabel>
            <div className="consultation-heading">
              <h2>Schedule a free 30-minute consultation.</h2>
              <p>
                Email Ackshat to find a time that works. Attach any supporting
                materials about your child&apos;s extracurricular activities (ECs).
              </p>
            </div>
            <div className="consultation-email-card">
              <div>
                <span className="eyebrow">LET&apos;S FIND A TIME</span>
                <h3>Start with an email.</h3>
                <p>
                  Share a few times you&apos;re available for a 30-minute call.
                  Attach relevant materials about your child&apos;s ECs to the email
                  before sending.
                </p>
              </div>
              <a className="button button-primary consultation-email-button" href={consultationEmail}>
                Email Ackshat <span aria-hidden="true">→</span>
              </a>
              <a className="consultation-email-address" href={consultationEmail}>
                ackshat.tiwari2@gmail.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell">
          <div className="footer-main">
            <div className="footer-brand-column">
              <Brand footer />
              <p>Free admissions guidance for every applicant.</p>
              <div className="social-links">
                <a href="[Placeholder]" aria-label="TikTok [Placeholder]">♪ <span>TikTok</span></a>
                <a href="[Placeholder]" aria-label="Instagram [Placeholder]">◎ <span>Instagram</span></a>
              </div>
            </div>
            <div className="footer-links">
              <h2>EXPLORE</h2>
              <a href="#timeline">Timeline</a>
              <a href="#compare">Compare</a>
              <a href="#faq">FAQ</a>
              <a href="#consultation">Free Consultation</a>
            </div>
            <div className="footer-independent">
              <h2>INDEPENDENT GUIDANCE</h2>
              <p>
                NOVA Magnet Guide is independent and is not affiliated with
                TJHSST or the Academies of Loudoun.
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2027 NOVA Magnet Guide</span>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
