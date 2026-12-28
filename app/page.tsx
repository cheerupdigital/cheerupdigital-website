"use client";

/* eslint-disable @next/next/no-img-element -- redesign images are plain
   <img> tags by design (extracted to /public/redesign), matching the
   approved standalone HTML exactly. */

import { useCallback, useEffect, useRef, useState } from "react";

const MARQUEE_ITEMS = [
  "Google Ads",
  "Meta Ads",
  "SEO",
  "Doctor Branding",
  "WhatsApp Automation",
  "Video & Reels",
  "Landing Pages",
  "AI Systems",
  "CRM & Lead Tracking",
];

const SERVICES = [
  {
    n: "01",
    label: "Acquisition",
    title: "Patient Acquisition",
    body: "A reliable, measurable flow of high-intent consultations. We engineer every campaign around treatment economics and optimise to booked consultations, not vanity clicks.",
    tags: ["Google Ads", "Meta Ads", "SEO", "Landing Pages"],
  },
  {
    n: "02",
    label: "Authority",
    title: "Authority Building",
    body: "We make your doctors recognised authorities, so patients arrive pre-sold and ready to book premium treatments.",
    tags: ["Doctor Branding", "Social Media & Reels", "YouTube Growth", "Podcast Production"],
  },
  {
    n: "03",
    label: "Automation",
    title: "Growth Automation",
    body: "Speed-to-lead decides who books. Our CRM, WhatsApp and AI workflows respond in seconds, nurture automatically and give you one source of truth from enquiry to treatment.",
    tags: ["CRM", "WhatsApp Automation", "AI Chatbots", "Lead Routing"],
  },
  {
    n: "04",
    label: "Creative",
    title: "Creative Production",
    body: "Cinematic video, refined photography and design systems that justify premium pricing and earn instant trust.",
    tags: ["Video Production", "Photography", "Ad Creative", "Brand Design"],
  },
];

type Enquiry = {
  name: string;
  clinic: string;
  city: string;
  type: string;
  budget: string;
  goal: string;
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openService, setOpenService] = useState(0);
  const [formMsg, setFormMsg] = useState<{ text: string; kind: "" | "err" | "ok" }>({
    text: "",
    kind: "",
  });
  const formRef = useRef<HTMLFormElement | null>(null);
  const accBodyRefs = useRef<Array<HTMLDivElement | null>>([]);

  /* ---- services accordion height (matches standalone behaviour) ---- */
  const syncAccordion = useCallback(() => {
    accBodyRefs.current.forEach((body, i) => {
      if (!body) return;
      body.style.maxHeight = openService === i ? `${body.scrollHeight}px` : "0px";
    });
  }, [openService]);

  useEffect(() => {
    syncAccordion();
    window.addEventListener("resize", syncAccordion);
    return () => window.removeEventListener("resize", syncAccordion);
  }, [syncAccordion]);

  /* ---- enquiry form -> WhatsApp / email ---- */
  const collect = useCallback((): Enquiry => {
    const data = formRef.current ? new FormData(formRef.current) : new FormData();
    const get = (key: string) => String(data.get(key) ?? "").trim();
    return {
      name: get("name"),
      clinic: get("clinic"),
      city: get("city"),
      type: get("type"),
      budget: get("budget"),
      goal: get("goal"),
    };
  }, []);

  const valid = useCallback((d: Enquiry) => {
    if (!d.name || !d.clinic) {
      setFormMsg({ text: "Please add your name and clinic name first.", kind: "err" });
      document.getElementById(!d.name ? "fName" : "fClinic")?.focus();
      return false;
    }
    return true;
  }, []);

  const messageText = useCallback((d: Enquiry) => {
    const lines = [
      "Hi Cheerup Digital, I'd like to book a growth consultation.",
      "",
      `Name: ${d.name}`,
      `Clinic: ${d.clinic}${d.city ? ` (${d.city})` : ""}`,
      `Clinic type: ${d.type}`,
      `Monthly budget: ${d.budget}`,
    ];
    if (d.goal) lines.push(`Biggest challenge: ${d.goal}`);
    return lines.join("\n");
  }, []);

  const handleSubmit = useCallback(
    (ev: React.FormEvent<HTMLFormElement>) => {
      ev.preventDefault();
      const d = collect();
      if (!valid(d)) return;
      setFormMsg({ text: "Opening WhatsApp with your enquiry ready to send…", kind: "ok" });
      window.open(
        `https://wa.me/918015566509?text=${encodeURIComponent(messageText(d))}`,
        "_blank",
        "noopener"
      );
    },
    [collect, valid, messageText]
  );

  const handleEmail = useCallback(() => {
    const d = collect();
    if (!valid(d)) return;
    setFormMsg({ text: "Opening your email app with the enquiry ready to send…", kind: "ok" });
    window.location.href =
      "mailto:info@cheerupdigital.com" +
      `?subject=${encodeURIComponent(`Growth consultation — ${d.clinic}`)}` +
      `&body=${encodeURIComponent(messageText(d))}`;
  }, [collect, valid, messageText]);

  /* ---- active nav highlighting ---- */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const navLinks = document.querySelectorAll<HTMLAnchorElement>("nav.main a[data-nav]");
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("data-nav") === e.target.id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["home", "services", "framework", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) so.observe(el);
    });
    return () => so.disconnect();
  }, []);

  /* ================================================================
     Advanced animation layer (ported from the standalone redesign):
     split headlines, staggered reveals, parallax, magnetic buttons,
     3D tilt, scroll progress. Disabled for prefers-reduced-motion.
     ================================================================ */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (reduced) {
      document
        .querySelectorAll(".reveal, .reveal-item, main h2, .hero h1")
        .forEach((el) => el.classList.add("in"));
      return;
    }

    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    const listen = <K extends keyof WindowEventMap>(
      target: Window,
      type: K,
      handler: (ev: WindowEventMap[K]) => void,
      options?: AddEventListenerOptions
    ) => {
      target.addEventListener(type, handler as EventListener, options);
      cleanups.push(() => target.removeEventListener(type, handler as EventListener, options));
    };

    document.documentElement.classList.add("anim");
    cleanups.push(() => document.documentElement.classList.remove("anim"));

    /* ---- scroll progress bar ---- */
    const progress = document.createElement("div");
    progress.id = "scrollProgress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
    cleanups.push(() => progress.remove());

    /* ---- split-word headlines ---- */
    function splitHeading(el: HTMLElement | null) {
      if (!el || el.dataset.split) return;
      el.dataset.split = "1";
      el.setAttribute("aria-label", (el.textContent ?? "").trim().replace(/\s+/g, " "));
      const nodes = Array.from(el.childNodes);
      el.innerHTML = "";
      let i = 0;
      const addWord = (content: Node) => {
        const w = document.createElement("span");
        w.className = "w";
        w.setAttribute("aria-hidden", "true");
        const inner = document.createElement("span");
        inner.className = "w-in";
        inner.style.setProperty("--i", String(i++));
        inner.appendChild(content);
        w.appendChild(inner);
        el.appendChild(w);
        el.appendChild(document.createTextNode(" "));
      };
      nodes.forEach((node) => {
        if (node.nodeType === 3) {
          (node.textContent ?? "")
            .split(/\s+/)
            .filter(Boolean)
            .forEach((word) => addWord(document.createTextNode(word)));
        } else if (node.nodeType === 1) {
          addWord(node);
        }
      });
      el.classList.add("split");
    }

    const h1 = document.querySelector<HTMLElement>(".hero h1");
    splitHeading(h1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => h1?.classList.add("in"));
    });
    later(() => h1?.classList.add("in"), 400);

    const h2s = document.querySelectorAll<HTMLElement>("main h2");
    h2s.forEach(splitHeading);

    /* ---- staggered reveal items ---- */
    function stagger(selector: string, step: number, wrap?: number) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.style.setProperty("--d", `${(wrap ? i % wrap : i) * step}ms`);
        if (!el.classList.contains("reveal")) el.classList.add("reveal-item");
      });
    }
    stagger(".pain-list li", 110);
    stagger(".clinic-card", 130, 3);
    stagger(".stage", 160, 3);
    stagger(".panel-points li", 120);
    stagger(".call-steps li", 110);
    stagger(".contact-lines a", 90);
    stagger("form .field", 70);
    stagger(".foot > *", 110);

    /* directional variants for the big blocks */
    document.getElementById("enquiryForm")?.classList.add("rv-right");
    document.querySelector(".contact-grid > div")?.classList.add("rv-left");
    document.querySelector(".panel")?.classList.add("rv-scale");

    /* ---- reveal observer (pre-triggers slightly before entry) ---- */
    const revealEls = document.querySelectorAll<HTMLElement>(".reveal, .reveal-item");
    const settle = (el: HTMLElement) => {
      const d = parseInt(el.style.getPropertyValue("--d"), 10) || 0;
      later(() => el.classList.add("settled"), d + 1000);
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              settle(e.target as HTMLElement);
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px 12% 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());

      const ioH = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              ioH.unobserve(e.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      h2s.forEach((el) => ioH.observe(el));
      cleanups.push(() => ioH.disconnect());
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
      h2s.forEach((el) => el.classList.add("in"));
    }

    /* ---- parallax targets ---- */
    const parallax: Array<{ el: HTMLElement; amount: number }> = [];
    const addParallax = (el: HTMLElement | null, amount: number) => {
      if (el) parallax.push({ el, amount });
    };
    addParallax(document.querySelector<HTMLElement>(".arch img"), 20);
    addParallax(document.querySelector<HTMLElement>(".arch-ring"), 34);
    document
      .querySelectorAll<HTMLElement>(".clinic-card .ph img")
      .forEach((img) => addParallax(img, 13));

    const stages = document.querySelector<HTMLElement>(".stages");
    const header = document.querySelector<HTMLElement>("header");
    const marquee = document.querySelector<HTMLElement>(".marquee");
    const hero = document.querySelector<HTMLElement>(".hero");
    const heroMedia = document.querySelector<HTMLElement>(".hero-media");
    const fc1 = document.querySelector<HTMLElement>(".fc-1");
    const fc2 = document.querySelector<HTMLElement>(".fc-2");

    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

    let scrollDirty = true;
    let lastY = window.scrollY;
    let skew = 0;
    listen(
      window,
      "scroll",
      () => {
        const y = window.scrollY;
        skew = clamp((y - lastY) * 0.045, -4.5, 4.5);
        lastY = y;
        scrollDirty = true;
      },
      { passive: true }
    );
    listen(window, "resize", () => {
      scrollDirty = true;
    });

    function updateScroll() {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      progress.style.transform = `scaleX(${p})`;
      header?.classList.toggle("scrolled", window.scrollY > 24);

      parallax.forEach((item) => {
        const r = item.el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) return;
        const rel = clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
        item.el.style.setProperty("translate", `0 ${(-rel * item.amount).toFixed(1)}px`);
      });

      if (stages) {
        const sr = stages.getBoundingClientRect();
        const sp = clamp((vh * 0.88 - sr.top) / (sr.height * 0.75 + vh * 0.2), 0, 1);
        stages.style.setProperty("--progress", `${(sp * 100).toFixed(1)}%`);
      }
    }

    /* ---- hero mouse parallax + spotlight (lerped) ---- */
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    if (finePointer && hero) {
      const onMove = (ev: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        tmx = clamp(((ev.clientX - r.left) / r.width) * 2 - 1, -1, 1);
        tmy = clamp(((ev.clientY - r.top) / r.height) * 2 - 1, -1, 1);
        hero.style.setProperty("--spot-x", `${((ev.clientX - r.left) / r.width) * 100}%`);
        hero.style.setProperty("--spot-y", `${((ev.clientY - r.top) / r.height) * 100}%`);
        hero.classList.add("spot-on");
      };
      const onLeave = () => {
        tmx = 0;
        tmy = 0;
        hero.classList.remove("spot-on");
      };
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
      });
    }

    /* ---- single rAF loop: lerp, skew decay, scroll updates ---- */
    let raf = 0;
    function loop() {
      mx += (tmx - mx) * 0.065;
      my += (tmy - my) * 0.065;
      if (heroMedia) {
        heroMedia.style.transform =
          `rotateY(${(mx * 2.4).toFixed(2)}deg) rotateX(${(-my * 2).toFixed(2)}deg)`;
      }
      fc1?.style.setProperty(
        "translate",
        `${(mx * -12).toFixed(1)}px ${(my * -9).toFixed(1)}px`
      );
      fc2?.style.setProperty(
        "translate",
        `${(mx * 15).toFixed(1)}px ${(my * 11).toFixed(1)}px`
      );

      if (Math.abs(skew) > 0.01) {
        skew *= 0.9;
        if (marquee) marquee.style.transform = `rotate(-.6deg) skewX(${skew.toFixed(2)}deg)`;
      } else if (marquee && marquee.style.transform) {
        marquee.style.transform = "";
      }

      if (scrollDirty) {
        scrollDirty = false;
        updateScroll();
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));

    if (finePointer) {
      /* ---- magnetic primary buttons ---- */
      document.querySelectorAll<HTMLElement>(".btn-yellow").forEach((btn) => {
        const onMove = (ev: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          const dx = clamp((ev.clientX - (r.left + r.width / 2)) * 0.22, -9, 9);
          const dy = clamp((ev.clientY - (r.top + r.height / 2)) * 0.3, -7, 7);
          btn.style.setProperty("translate", `${dx.toFixed(1)}px ${dy.toFixed(1)}px`);
        };
        const onLeave = () => btn.style.setProperty("translate", "");
        btn.addEventListener("pointermove", onMove);
        btn.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
        });
      });

      /* ---- 3D tilt + glare on cards ---- */
      const tilt = (el: HTMLElement, max: number, lift: number) => {
        const onMove = (ev: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (ev.clientX - r.left) / r.width;
          const py = (ev.clientY - r.top) / r.height;
          el.style.setProperty("--gx", `${px * 100}%`);
          el.style.setProperty("--gy", `${py * 100}%`);
          el.style.transform =
            `perspective(950px) translateY(${lift}px)` +
            ` rotateX(${((0.5 - py) * max).toFixed(2)}deg)` +
            ` rotateY(${((px - 0.5) * max).toFixed(2)}deg)`;
        };
        const onLeave = () => {
          el.style.transform = "";
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      };
      document
        .querySelectorAll<HTMLElement>(".clinic-card")
        .forEach((el) => tilt(el, 7, -5));
      document.querySelectorAll<HTMLElement>(".stage").forEach((el) => tilt(el, 5, -4));
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <header>
        <div className="wrap">
          <div className="bar">
            <a className="logo" href="#home" aria-label="Cheerup Digital — home">
              <img src="/redesign/logo.png" alt="Cheerup Digital — We build each other up" width="1000" height="246" />
            </a>
            <nav className="main" aria-label="Main">
              <a href="#home" data-nav="home">Home</a>
              <a href="#services" data-nav="services">Services</a>
              <a href="#framework" data-nav="framework">Framework</a>
              <a href="#contact" data-nav="contact">Contact</a>
            </nav>
            <a className="btn btn-yellow" href="#contact">Book consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <button
              type="button"
              className="menu-btn"
              id="menuBtn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
          <nav className={`mobile-nav${menuOpen ? " open" : ""}`} id="mobileNav" aria-label="Mobile">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#framework" onClick={() => setMenuOpen(false)}>Framework</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact — book a consultation</a>
          </nav>
        </div>
      </header>

      <main>
  
        <section className="hero" id="home" aria-labelledby="home-heading">
          <div className="wrap hero-grid">
            <div>
              <span className="chip"><span className="dot"></span>Growth partner for skin, hair &amp; aesthetic clinics</span>
              <h1 id="home-heading">We help clinics <span className="hl">grow faster.</span></h1>
              <p className="sub">Generate <strong>more consultations</strong>, build <strong>doctor authority</strong> and scale revenue through proven growth systems — not guesswork.</p>
              <div className="cta-row">
                <a className="btn btn-yellow" href="#contact">Book a growth consultation</a>
                <a className="btn btn-ghost" href="#framework">See how it works</a>
              </div>
              <p className="hero-note">Based in Saket, New Delhi · Working with clinics across India</p>
            </div>
            <div className="hero-media">
              <div className="arch-ring" aria-hidden="true"></div>
              <div className="arch">
                <img src="/redesign/hero-clinic.jpg" alt="Bright, modern aesthetic clinic interior with a treatment room" width="1600" height="893" loading="eager" />
              </div>
              <div className="float-card fc-2">
                <span className="badge" aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" fill="currentColor"/></svg>
                </span>
                <div>
                  <div className="t">Zero-leak follow-up</div>
                  <div className="s">WhatsApp + CRM automation</div>
                </div>
              </div>
              <div className="float-card fc-1">
                <div className="t">One growth system, end to end</div>
                <div className="steps-mini"><span>Attract</span><span>Convert</span><span>Scale</span></div>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee-clip" aria-hidden="true">
          <div className="marquee"><div className="marquee-track" id="marqueeTrack">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                  <span key={i}>{item} <i>✦</i></span>
                ))}
              </div></div>
        </div>

  
        <section className="section" id="problem" aria-labelledby="problem-heading">
          <div className="wrap problem-grid">
            <div className="reveal">
              <p className="kicker">The real problem</p>
              <h2 id="problem-heading">Most clinics don’t have a marketing problem. They have a growth problem.</h2>
              <p className="lede">More leads won’t fix a leaky funnel. Predictable growth comes from systems — across attraction, conversion and retention — working together, so growth becomes a process you can measure, not a gamble you hope pays off.</p>
            </div>
            <ul className="pain-list reveal">
              <li>
                <span className="n">1</span>
                <div><h3>Inconsistent enquiries</h3>
                <p>A busy week, then silence. Campaigns run on hope instead of a pipeline you can plan around.</p></div>
              </li>
              <li>
                <span className="n">2</span>
                <div><h3>Leads go cold</h3>
                <p>Enquiries wait hours for a reply while the patient books with the clinic that answered first.</p></div>
              </li>
              <li>
                <span className="n">3</span>
                <div><h3>Expertise stays invisible</h3>
                <p>World-class outcomes, but patients can’t see why your doctor is the obvious choice.</p></div>
              </li>
            </ul>
          </div>
        </section>

  
        <section className="section" id="who-we-help" aria-labelledby="who-we-help-heading" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="reveal">
              <p className="kicker">Who we help</p>
              <h2 id="who-we-help-heading">Built only for skin, hair and aesthetic clinics like yours.</h2>
              <p className="lede">No generalist playbooks. Every campaign, page and follow-up is engineered around treatment economics and booked consultations.</p>
            </div>
            <div className="cards">
              <article className="clinic-card reveal">
                <div className="ph"><img src="/redesign/skin-clinic.jpg" alt="Dermatologist examining a patient’s skin in a bright clinic" width="1000" height="666" loading="lazy" /></div>
                <div className="body">
                  <h3>Skin clinics</h3>
                  <p>Fill the calendar for high-value treatments with intent-led campaigns and doctor-led content patients trust.</p>
                  <div className="tags"><span>Acne &amp; pigmentation</span><span>Laser</span><span>Medifacials</span></div>
                </div>
              </article>
              <article className="clinic-card reveal">
                <div className="ph"><img src="/redesign/hair-clinic.jpg" alt="Doctor consulting a patient about hair restoration" width="1200" height="669" loading="lazy" /></div>
                <div className="body">
                  <h3>Hair clinics</h3>
                  <p>Long consideration cycles need authority and nurture — we keep high-ticket enquiries warm until they book.</p>
                  <div className="tags"><span>Transplant</span><span>PRP / GFC</span><span>Hair fall</span></div>
                </div>
              </article>
              <article className="clinic-card reveal">
                <div className="ph"><img src="/redesign/aesthetic-clinic.jpg" alt="Aesthetic practitioner treating a patient in a modern clinic" width="1200" height="872" loading="lazy" /></div>
                <div className="body">
                  <h3>Aesthetic clinics</h3>
                  <p>Premium positioning, search visibility for every treatment, and creative that justifies premium pricing.</p>
                  <div className="tags"><span>Injectables</span><span>Anti-ageing</span><span>Body contouring</span></div>
                </div>
              </article>
            </div>
          </div>
        </section>

  
        <section className="section" id="services" aria-labelledby="services-heading" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="reveal">
              <p className="kicker">What we do</p>
              <h2 id="services-heading">Clinic digital marketing services: everything your clinic needs to grow predictably.</h2>
              <p className="lede">Four connected capabilities that move a patient from first impression to loyal advocate — delivered by specialists who only work with clinics.</p>
            </div>
            <div className="acc" id="servicesAcc">
              {SERVICES.map((service, i) => (
                <div key={service.n} className={`acc-item${openService === i ? " open" : ""}`}>
                  <button
                    type="button"
                    className="acc-head"
                    aria-expanded={openService === i}
                    onClick={() => setOpenService(openService === i ? -1 : i)}
                  >
                    <span className="num">{service.n} · {service.label}</span>
                    <span className="ttl">{service.title}</span>
                    <span className="plus" aria-hidden="true">+</span>
                  </button>
                  <div
                    className="acc-body"
                    ref={(el) => { accBodyRefs.current[i] = el; }}
                  >
                    <div className="acc-inner">
                      <p>{service.body}</p>
                      <div className="tags">
                        {service.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

  
        <section className="section framework" id="framework" aria-labelledby="framework-heading">
          <div className="wrap">
            <div className="reveal">
              <p className="kicker">The Cheerup growth framework</p>
              <h2 id="framework-heading">Three stages that turn clinic marketing spend into predictable revenue.</h2>
              <p className="lede">Every engagement runs through the same operating system — so you always know where the next consultations are coming from.</p>
            </div>
            <div className="stages">
              <article className="stage reveal">
                <div className="big">01</div>
                <h3>Attract</h3>
                <p>Put your clinic in front of high-intent patients actively searching for the treatments you offer.</p>
                <ul><li>Google Ads</li><li>Meta Ads</li><li>SEO</li><li>Content marketing</li></ul>
                <span className="arrow" aria-hidden="true">→</span>
              </article>
              <article className="stage reveal">
                <div className="big">02</div>
                <h3>Convert</h3>
                <p>Turn attention into booked consultations with frictionless journeys and zero-leak follow-up.</p>
                <ul><li>Landing pages</li><li>CRM</li><li>WhatsApp automation</li><li>Lead tracking</li></ul>
                <span className="arrow" aria-hidden="true">→</span>
              </article>
              <article className="stage reveal">
                <div className="big">03</div>
                <h3>Scale</h3>
                <p>Compound growth by building doctor authority, retaining patients and automating with AI.</p>
                <ul><li>Personal branding</li><li>Video marketing</li><li>Patient retention</li><li>AI systems</li></ul>
              </article>
            </div>
          </div>
        </section>

  
        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="wrap">
            <div className="panel reveal">
              <div>
                <img className="logo-big" src="/redesign/logo.png" alt="Cheerup Digital — We build each other up" width="1000" height="246" loading="lazy" />
                <h2 id="about-heading">We build each other up.</h2>
                <p className="lede">Cheerup Digital is a digital marketing agency in Saket, New Delhi, and a growth partner exclusively for skin, hair and aesthetic clinics in Delhi NCR and across India. “We build each other up” is not just our tagline — it’s how we work, measured in booked consultations, not vanity clicks.</p>
              </div>
              <ul className="panel-points">
                <li>
                  <h3>Clinic-only focus</h3>
                  <p>Skin, hair and aesthetic clinics are all we do — so every system is built for your treatments, your patients, your economics.</p>
                </li>
                <li>
                  <h3>AI woven through every stage</h3>
                  <p>AI lead qualification, 24/7 chatbots and reporting that ties spend to revenue — your clinic responds faster and scales without adding headcount.</p>
                </li>
                <li>
                  <h3>Optimised to booked consultations</h3>
                  <p>Campaigns are judged on consultations and treatment revenue, with one live view from first click to loyal patient.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

  

        <section className="section faq" id="faq" aria-labelledby="faq-heading" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="reveal">
              <p className="kicker">Questions, answered</p>
              <h2 id="faq-heading">Digital marketing for skin, hair and aesthetic clinics — FAQs.</h2>
              <p className="lede">Straight answers about how Cheerup Digital helps clinics in Delhi and across India grow. Anything else, ask us on a <a href="#contact">growth consultation call</a>.</p>
            </div>
            <div className="faq-list">
              <details className="faq-item reveal">
                <summary><h3>What does Cheerup Digital do?</h3></summary>
                <p>Cheerup Digital is a digital marketing agency and growth partner for skin, hair and aesthetic clinics. Based in Saket, New Delhi, it helps clinics generate more consultations, build doctor authority and create predictable patient acquisition systems through paid ads, SEO, landing pages, CRM and WhatsApp automation, AI lead qualification and creative production.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>Which clinics does Cheerup Digital work with?</h3></summary>
                <p>Cheerup Digital works only with skin clinics, hair clinics and aesthetic clinics, with a primary focus on high-ticket clinics in Delhi and the Delhi NCR region, and partnerships with clinics across India.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>Where is Cheerup Digital based?</h3></summary>
                <p>Cheerup Digital is based in Saket, New Delhi, India, and works remotely with skin, hair and aesthetic clinics across India. You can reach the team at +91 80155 66509 or info@cheerupdigital.com.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>How does patient acquisition for a clinic work?</h3></summary>
                <p>Cheerup Digital uses a three-stage framework: Attract high-intent patients with Google Ads, Meta Ads, SEO and content; Convert enquiries into booked consultations with landing pages, CRM, WhatsApp automation and lead tracking; then Scale with doctor personal branding, video marketing, patient retention and AI systems.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>Should a clinic use Google Ads or Meta Ads?</h3></summary>
                <p>Google Ads captures patients already searching for a treatment, while Meta Ads creates demand and builds doctor authority with people who are not searching yet. Cheerup Digital typically combines both, optimised to booked consultations and treatment economics rather than clicks.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>How fast will a clinic see results?</h3></summary>
                <p>Paid campaigns can generate enquiries quickly, but a predictable, optimised consultation pipeline is built over time as campaigns, landing pages and follow-up systems are tested and improved. Cheerup Digital maps this honestly in a 90-day growth plan during the first consultation, rather than promising instant results.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>What makes Cheerup Digital different from a generalist agency?</h3></summary>
                <p>Cheerup Digital works only with skin, hair and aesthetic clinics, and measures success in booked consultations, not vanity clicks. Its founder previously built return on ad spend from 3x to 7.9x while working with SkinQure and created a complete end-to-end lead-handling system there; that experience shapes the Attract, Convert and Scale system used for clinic partners.</p>
              </details>
              <details className="faq-item reveal">
                <summary><h3>How do we start working with Cheerup Digital?</h3></summary>
                <p>Book a growth consultation using the form on this page, by WhatsApp or call on +91 80155 66509, or by email at info@cheerupdigital.com. The first call includes a funnel teardown and a clear 90-day growth plan, with no pressure to proceed.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading" style={{ paddingTop: 24 }}>
          <div className="wrap contact-grid">
            <div className="reveal">
              <p className="kicker">Let’s grow together</p>
              <h2 id="contact-heading">Book your clinic growth consultation.</h2>
              <p className="lede">Tell us about your clinic. We’ll come prepared with a clear view of where your next wave of consultations can come from.</p>
              <ol className="call-steps">
                <li><span className="n">1</span><div><h3>Funnel teardown</h3><p>We review your current acquisition journey and pinpoint exactly where consultations are leaking.</p></div></li>
                <li><span className="n">2</span><div><h3>A 90-day growth plan</h3><p>Walk away with a clear, prioritised roadmap — whether or not we work together.</p></div></li>
                <li><span className="n">3</span><div><h3>No pressure, ever</h3><p>This is a strategy call, not a sales pitch. We only partner with clinics we can genuinely grow.</p></div></li>
              </ol>
              <div className="contact-lines">
                <a href="tel:+918015566509"><span className="ic" aria-hidden="true">☎</span><span><small>Call or WhatsApp</small>+91 80155 66509</span></a>
                <a href="mailto:info@cheerupdigital.com"><span className="ic" aria-hidden="true">✉</span><span><small>Email</small>info@cheerupdigital.com</span></a>
                <a href="https://cheerupdigital.com/" target="_blank" rel="noopener"><span className="ic" aria-hidden="true">⌂</span><span><small>Visit us</small>Saket, New Delhi · cheerupdigital.com</span></a>
              </div>
            </div>

            <form id="enquiryForm" className="reveal" noValidate ref={formRef} onSubmit={handleSubmit}>
              <h3>Tell us about your clinic</h3>
              <p className="fsub">Fill this in and we’ll open WhatsApp with your details ready to send — or send it by email instead.</p>
              <div className="fgrid">
                <div className="field">
                  <label htmlFor="fName">Your name *</label>
                  <input id="fName" name="name" type="text" autoComplete="name" placeholder="Dr. …" />
                </div>
                <div className="field">
                  <label htmlFor="fClinic">Clinic name *</label>
                  <input id="fClinic" name="clinic" type="text" autoComplete="organization" placeholder="Clinic name" />
                </div>
                <div className="field">
                  <label htmlFor="fCity">City</label>
                  <input id="fCity" name="city" type="text" autoComplete="address-level2" placeholder="e.g. Delhi" />
                </div>
                <div className="field">
                  <label htmlFor="fType">Clinic type</label>
                  <select id="fType" name="type">
                    <option>Skin clinic</option>
                    <option>Hair clinic</option>
                    <option>Aesthetic clinic</option>
                    <option>Skin, hair &amp; aesthetics</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="fBudget">Monthly marketing budget</label>
                  <select id="fBudget" name="budget">
                    <option>Under ₹1L / month</option>
                    <option>₹1L – ₹3L / month</option>
                    <option>₹3L – ₹7L / month</option>
                    <option>₹7L – ₹15L / month</option>
                    <option>₹15L+ / month</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="fGoal">What’s your biggest growth challenge?</label>
                  <textarea id="fGoal" name="goal" placeholder="e.g. Plenty of enquiries, but too few turn into consultations…"></textarea>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-yellow">Send on WhatsApp →</button>
                <button type="button" className="btn btn-ghost" id="emailBtn" onClick={handleEmail}>Send by email instead</button>
                <p className={`form-msg${formMsg.kind ? ` ${formMsg.kind}` : ""}`} id="formMsg" role="status" aria-live="polite">{formMsg.text}</p>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <a className="logo" href="#home" aria-label="Cheerup Digital — back to top">
                <img src="/redesign/logo.png" alt="Cheerup Digital — We build each other up" width="1000" height="246" loading="lazy" />
              </a>
              <p>Growth partner for skin, hair and aesthetic clinics. More consultations, stronger doctor brands and predictable patient acquisition systems.</p>
            </div>
            <nav aria-label="Footer">
              <span className="h">Explore</span>
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#framework">Framework</a>
              <a href="#faq">Clinic marketing FAQs</a>
              <a href="#contact">Book a consultation</a>
            </nav>
            <nav aria-label="Contact">
              <span className="h">Contact</span>
              <a href="tel:+918015566509">+91 80155 66509</a>
              <a href="mailto:info@cheerupdigital.com">info@cheerupdigital.com</a>
              <a href="https://cheerupdigital.com/" target="_blank" rel="noopener">cheerupdigital.com</a>
              <a href="#contact">Saket, New Delhi</a>
            </nav>
          </div>
          <div className="copyright">
            <span>© 2026 Cheerup Digital. All rights reserved.</span>
            <span>We build each other up.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
