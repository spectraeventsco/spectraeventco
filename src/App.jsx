import { useState } from 'react'
import { ArrowUpRight, Play, Menu, X, Sparkles, Link2, Feather, UserRound, Theater, Infinity as InfinityIcon, CalendarDays, Clock3, MapPin, Check, Crown, Gem, Ticket } from 'lucide-react'

const BOOKING_URL = 'https://in.bookmyshow.com/explore/home/warangal' // Replace with the actual BookMyShow event URL

const experiences = [
  { icon: Link2, title: 'Thrilling', sub: 'Escape Acts' },
  { icon: Feather, title: 'Breathtaking', sub: 'Levitation' },
  { icon: UserRound, title: 'Astonishing', sub: 'Disappearances' },
  { icon: Theater, title: 'Spectacular', sub: 'Stage Surprises' },
  { icon: Sparkles, title: 'Unbelievable', sub: 'Magical Feats' },
  { icon: InfinityIcon, title: 'Magic Beyond', sub: 'Imagination' },
]

const tickets = [
  { name: 'VVIP', price: '₹1,500/-', icon: Crown, featured: true, perks: ['Best View Seating', 'Priority Entry', 'Meet & Greet (Limited)', 'Exclusive Merchandise'] },
  { name: 'VIP', price: '₹999/-', icon: Gem, perks: ['Premium Seating', 'Priority Entry', 'Event Souvenir'] },
  { name: 'GENERAL', price: '₹699/-', icon: Ticket, perks: ['Standard Seating', 'Event Access'] },
]

function BookingButton({ className = '', children = 'Book My Ticket' }) {
  return <a className={className} href={BOOKING_URL} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={17} /></a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const nav = [
    ['Home', '#home'], ['About the Show', '#about'], ['The Magician', '#magician'],
    ['Tickets', '#tickets'], ['Gallery', '#gallery'],
  ]

  return (
    <main>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span><b>SPECTRA</b><small>EVENT CO.</small></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        </nav>
        <BookingButton className="header-book">Book My Ticket</BookingButton>
      </header>

      <section className="hero" id="home">
        <div className="curtain curtain-left" /><div className="curtain curtain-right" />
        <div className="hero-content">
          <div className="eyebrow">SPECTRA EVENT CO. PRESENTS</div>
          <div className="ornament">━━━━━━ ✦ ━━━━━━</div>
          <h1>THE GRAND<br /><span>ILLUSION NIGHT</span></h1>
          <p className="hero-subtitle">A LIVE MAGIC SHOW EXPERIENCE</p>
          <div className="featuring"><span>FEATURING</span><h2>B.S. REDDY</h2><p>SUPER STAR OF INDIAN MAGIC</p></div>
          <div className="talent">GRAND FINALIST OF<br /><strong>INDIA'S GOT<br />TALENT</strong></div>
          <div className="hero-actions">
            <BookingButton className="btn btn-gold" />
            <button className="btn btn-outline" onClick={() => setVideoOpen(true)}>Watch Trailer <Play size={14} /></button>
          </div>
        </div>
        <div className="hero-magician"><img src="/images/hero-magician.png" alt="B.S. Reddy performing magic" /></div>
        <a className="scroll-cue" href="#experiences">↓</a>
      </section>

      <section className="experiences section" id="experiences">
        <div className="section-heading"><span>✦</span><h2>EXPERIENCE THE EXTRAORDINARY</h2><span>✦</span></div>
        <div className="experience-grid">
          {experiences.map(({icon: Icon, title, sub}) => <article className="experience-card" key={title}><Icon /><p>{title}<br />{sub}</p></article>)}
        </div>  
      </section>

      <section className="tickets section" id="tickets">
        <div className="ticket-intro"><h2>CHOOSE <br />YOUR <br />EXPERIENCE</h2><p>Three exclusive ways to<br />witness the magic live.</p></div>
        <div className="ticket-grid">
          {tickets.map(({name,price,icon:Icon,featured,perks}) => <article className={`ticket-card ${featured ? 'featured' : ''}`} key={name}>
            <Icon className="ticket-icon" /><h3>{name}</h3><div className="price">{price}</div>
            <ul>{perks.map(perk => <li key={perk}><Check size={15}/>{perk}</li>)}</ul>
            <BookingButton className="ticket-link">Book {name}</BookingButton>
          </article>)}
        </div>
        <BookingButton className="btn btn-gold ticket-main-cta" />
      </section>

      <section className="about section" id="about">
        <button className="video-card" onClick={() => setVideoOpen(true)} aria-label="Play show trailer">
          <img src="/images/show-thumbnail.jpg" alt="The Grand Illusion Night live show" />
          <span className="play-circle"><Play fill="currentColor" /></span>
        </button>
        <div className="about-copy"><span className="eyebrow">THE SHOW</span><h2>THE MAGIC SHOW<br />TAKES YOU TO THE<br /><em>WORLD OF ILLUSION</em></h2><div className="ornament">━━━━ ✦ ━━━━</div><p>A spellbinding live experience where reality blurs, the impossible comes alive, and you become part of the magic.</p></div>
      </section>

      <section className="event-strip">
        <div><CalendarDays /><span><small>SUNDAY,</small><b>10<sup>th</sup> JANUARY</b></span></div>
        <div><Clock3 /><span><small>TWO SHOWS</small><b>4:00 PM&nbsp; | &nbsp;8:00 PM</b></span></div>
        <div><MapPin /><span><small>WARANGAL</small><b>(VENUE DETAILS SOON)</b></span></div>
      </section>

      <section className="magician section" id="magician">
        <div className="magician-image"><img src="/images/magician-portrait.jpg" alt="Magician B.S. Reddy" /></div>
        <div><span className="eyebrow">MEET THE MAGICIAN</span><h2>B.S. REDDY</h2><p>A captivating performer bringing wonder, mystery, and extraordinary illusions to the stage.</p><BookingButton className="btn btn-outline" /></div>
      </section>

      <section className="gallery section" id="gallery"><div className="section-heading"><span>✦</span><h2>GLIMPSES OF MAGIC</h2><span>✦</span></div><div className="gallery-grid">
        {['gallery-1.jpg','gallery-2.jpg','gallery-3.jpg'].map((img,i)=><img key={img} src={`/images/${img}`} alt={`Magic show gallery ${i+1}`} />)}
      </div></section>

      <footer><a className="brand" href="#home"><span className="brand-mark">S</span><span><b>SPECTRA</b><small>EVENT CO.</small></span></a><p>Creating extraordinary experiences.</p><small>© {new Date().getFullYear()} Spectra Event Co. All rights reserved.</small></footer>

      {videoOpen && <div className="video-modal" role="dialog" aria-modal="true" aria-label="Show trailer" onClick={() => setVideoOpen(false)}>
        <button className="modal-close" onClick={() => setVideoOpen(false)} aria-label="Close trailer"><X /></button>
        <video controls autoPlay onClick={e => e.stopPropagation()}><source src="/videos/trailer.mp4" type="video/mp4" />Your browser does not support video playback.</video>
      </div>}
    </main>
  )
}
