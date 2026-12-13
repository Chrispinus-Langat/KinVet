import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const services = [
  { id: 'wellness', number: '01', name: 'Wellness visits', blurb: 'A calm, complete check-in for every chapter of life.', price: 'From $85', meta: '45 min' },
  { id: 'vaccines', number: '02', name: 'Vaccinations', blurb: 'Thoughtful protection, tailored to your pet’s actual routine.', price: 'From $55', meta: '20 min' },
  { id: 'dental', number: '03', name: 'Dental care', blurb: 'Fresh breath is nice. Comfortable, healthy gums are better.', price: 'From $120', meta: '30–60 min' },
  { id: 'surgery', number: '04', name: 'Surgery & recovery', blurb: 'Clear plans, gentle monitoring, and a team that keeps you close.', price: 'From $450', meta: 'By consult' },
  { id: 'urgent', number: '05', name: 'Same-day urgent care', blurb: 'When something feels off, we make room to help you understand why.', price: 'From $150', meta: 'Seen first' },
  { id: 'grooming', number: '06', name: 'Grooming & boarding', blurb: 'A soft landing for the in-between days, too.', price: 'From $60', meta: 'By stay' },
];

const vets = [
  { initials: 'JM', name: 'Dr. Jordan Mbele', role: 'Medical director · DVM', detail: 'Fear-free care, internal medicine' },
  { initials: 'AS', name: 'Dr. Aisha Singh', role: 'Veterinarian · DVM', detail: 'Surgery, senior pets' },
  { initials: 'LN', name: 'Dr. Luca Nguyen', role: 'Veterinarian · DVM', detail: 'Cats, dermatology' },
];

const reviews = [
  { quote: 'They explained everything without making us feel rushed. Juniper actually walked back in happily.', name: 'Mia & Juniper', meta: 'Wellness visit' },
  { quote: 'The space is beautiful, but the patience is what keeps us coming back.', name: 'David & Otis', meta: 'Dental care' },
  { quote: 'A very sick cat, a very calm team, and a clear plan by the time we left.', name: 'Rina & Miso', meta: 'Urgent care' },
];

function Logo() {
  return <a className="logo" href="#top" aria-label="Kin and Care home"><span className="logo-mark"><i></i></span><span>kin <b>&</b> care</span></a>;
}

function Arrow() { return <span className="arrow" aria-hidden="true">↗</span>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState('wellness');
  const [date, setDate] = useState('Tue, 17 Dec');
  const [time, setTime] = useState('10:30 am');
  const [confirmed, setConfirmed] = useState(false);
  const service = services.find((item) => item.id === selected);

  const scrollToBooking = () => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div id="top" className="site-shell">
      <header className="nav-wrap">
        <div className="nav container">
          <Logo />
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}><span></span><span></span></button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#care" onClick={() => setMenuOpen(false)}>Our care</a>
            <a href="#team" onClick={() => setMenuOpen(false)}>The team</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>Our approach</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Find us</a>
          </nav>
          <button className="nav-cta" onClick={scrollToBooking}>Book a visit <Arrow /></button>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> Open today until 7 pm <span className="eyebrow-rule"></span> Nairobi / Westlands</div>
            <h1>Good care feels like <em>being known.</em></h1>
            <p className="hero-intro">Modern veterinary medicine with more patience, more context, and a softer place to land.</p>
            <div className="hero-actions"><button className="button primary" onClick={scrollToBooking}>Find a time <Arrow /></button><a className="text-link" href="#care">See how we care <Arrow /></a></div>
            <div className="hero-proof"><div className="avatars"><span>JM</span><span>AS</span><span>LN</span></div><div><div className="stars">★★★★★ <strong>4.9</strong></div><p>Loved by 2,000+ pet families</p></div></div>
          </div>
          <div className="hero-visual">
            <div className="image-frame"><img src="/hero-pets.jpg" alt="Happy dog and cat resting together" /><div className="image-caption"><span>01 / 04</span><b>A calmer kind of clinic.</b></div></div>
            <div className="floating-note note-one"><span className="note-dot"></span><div><b>Fear-free visits</b><small>We move at their pace.</small></div></div>
            <div className="floating-note note-two"><span className="note-icon">✦</span><div><b>Same-day care</b><small>When life surprises you.</small></div></div>
            <div className="hero-stamp">Care<br /><i>with</i><br />context</div>
          </div>
        </section>

        <section className="trustbar"><div className="container trust-grid"><div><b>12</b><span>years in the neighborhood</span></div><div><b>8,400+</b><span>pets cared for</span></div><div><b>100%</b><span>licensed veterinary team</span></div><div><b>7 days</b><span>open every week</span></div></div></section>

        <section id="care" className="section container care-section"><div className="section-heading"><div><span className="section-kicker">What we do</span><h2>Care for the <em>whole</em> story.</h2></div><p>From first vaccines to the slower seasons of senior life, thoughtful medicine starts with listening.</p></div><div className="service-grid">{services.map((item) => <button className={selected === item.id ? 'service-card selected' : 'service-card'} key={item.id} onClick={() => { setSelected(item.id); setConfirmed(false); }}><span className="service-number">{item.number}</span><span className="service-body"><strong>{item.name}</strong><span>{item.blurb}</span><small>{item.price} <i>·</i> {item.meta}</small></span><Arrow /></button>)}</div></section>

        <section id="story" className="story-section"><div className="container story-grid"><div className="story-side"><span className="section-kicker">The Kin & Care difference</span><div className="big-number">02</div><p>Small details matter when you’re trusting someone with a family member.</p></div><div className="story-main"><h2>Medicine, with the <em>human</em> part left in.</h2><p className="story-lead">We built Kin & Care for the moment after you say, “Something’s not quite right.” No jargon wall. No hurried handoff. Just experienced people who help you understand what happens next.</p><div className="principles"><div><span>01</span><b>Explain the why</b><p>Every recommendation comes with the context to make a good decision.</p></div><div><span>02</span><b>Make room for feelings</b><p>Pets can be nervous. So can people. We leave space for both.</p></div><div><span>03</span><b>Stay close after</b><p>Clear follow-up plans, familiar faces, and a team that remembers.</p></div></div></div></div></section>

        <section id="team" className="section container team-section"><div className="section-heading"><div><span className="section-kicker">Meet your care team</span><h2>Good people. <em>Great</em> listeners.</h2></div><a className="text-link" href="#contact">Meet the whole team <Arrow /></a></div><div className="vet-grid">{vets.map((vet, index) => <article className="vet-card" key={vet.name}><div className={`vet-photo vet-${index + 1}`}><span>{vet.initials}</span><i>✦</i></div><h3>{vet.name}</h3><p>{vet.role}</p><small>{vet.detail}</small></article>)}</div></section>

        <section className="review-section"><div className="container"><div className="review-top"><div><span className="section-kicker">Notes from the neighborhood</span><h2>They said it <em>best.</em></h2></div><div className="review-rating"><strong>4.9</strong><span>★★★★★</span><small>from 500+ reviews</small></div></div><div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.name}><div className="quote-mark">“</div><p>{review.quote}</p><footer><b>{review.name}</b><span>{review.meta}</span></footer></article>)}</div></div></section>

        <section id="booking" className="booking-section container"><div className="booking-copy"><span className="section-kicker">Your next step</span><h2>Choose a time. <em>We’ll take it from here.</em></h2><p>Tell us a little about what you need and we’ll hold a gentle, unrushed slot for you.</p><div className="booking-aside"><span className="aside-icon">↗</span><div><b>Not sure what to book?</b><p>Call <a href="tel:+254709555014">+254 709 555 014</a>. We’ll help you choose.</p></div></div></div><div className="booking-card">{confirmed ? <div className="confirmation"><span className="confirm-mark">✓</span><span className="section-kicker">You’re on the list</span><h3>We’ll see you soon.</h3><p>Your {service.name.toLowerCase()} is pencilled in for <b>{date}</b> at <b>{time}</b>.</p><button className="button secondary" onClick={() => setConfirmed(false)}>Edit booking</button></div> : <><div className="booking-head"><span className="section-kicker">Book a visit</span><span>1 min</span></div><label>What do you need?<select value={selected} onChange={(e) => setSelected(e.target.value)}>{services.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label><div className="booking-row"><label>Preferred day<select value={date} onChange={(e) => setDate(e.target.value)}><option>Tue, 17 Dec</option><option>Wed, 18 Dec</option><option>Thu, 19 Dec</option></select></label><label>Time<select value={time} onChange={(e) => setTime(e.target.value)}><option>10:30 am</option><option>12:00 pm</option><option>3:30 pm</option></select></label></div><button className="button dark full" onClick={() => setConfirmed(true)}>Request this time <Arrow /></button><small className="booking-note">No payment required. We’ll confirm by phone.</small></>}</div></section>

        <section id="contact" className="contact-section"><div className="container contact-grid"><div><Logo /><p className="contact-tag">Expert care. Softer landing.</p></div><div><span className="section-kicker">Visit us</span><p>14 Riverside Lane<br />Westlands, Nairobi</p><a href="https://maps.google.com" className="text-link">Get directions <Arrow /></a></div><div><span className="section-kicker">Hours</span><p>Mon–Fri · 8 am–7 pm<br />Sat–Sun · 9 am–5 pm</p><a href="tel:+254709555014" className="text-link">+254 709 555 014 <Arrow /></a></div><div><span className="section-kicker">For urgent care</span><p>Call first so we can make room and guide you in safely.</p><a href="tel:+254709555014" className="urgent-link">Call now <Arrow /></a></div></div><div className="container footer-bottom"><span>© 2026 Kin & Care Veterinary</span><span>Privacy · Accessibility · Instagram</span><span>Made for the pets we know by name.</span></div></section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
