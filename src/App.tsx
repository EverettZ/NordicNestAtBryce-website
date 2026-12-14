import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BedDouble, ChevronDown, ChevronLeft, ChevronRight, Coffee, Film, Flame, Gamepad2, House, MapPin, Menu, PlugZap, Trees, Waves, X } from 'lucide-react';
import { AnalyticsPrivacy, trackBookingClick } from './Analytics';
import { Soundtrack } from './Soundtrack';
import { activities, bedrooms, comforts, familyStay, faqs, links, navigation, patio, photos, property, recommendations, type Photo } from './content';

function NestMark() {
  return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M10 36V12l28 24V12M16 36V18m16 12V12" stroke="currentColor" strokeWidth="1.5"/><path d="M5 42h38M5 6h38" stroke="currentColor" strokeWidth="1"/></svg>;
}
function Brand() {
  return <a className="brand" href="#top" aria-label="The Nordic Nest, home"><NestMark /><span><span className="brand-name">THE NORDIC NEST</span><span className="brand-subtitle">A MOUNTAIN HOME AT BRYCE</span></span></a>;
}
function BookingLink({ className = '', children = 'Check availability on Airbnb', placement }: { className?: string; children?: ReactNode; placement: 'header' | 'hero' | 'closing' | 'mobile' }) {
  return <a className={`button ${className}`} href={property.bookingUrl} onClick={() => trackBookingClick(placement)} data-booking-placement={placement} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}
function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={`text-link ${className}`} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}
function PropertyImage({ id, className = '', priority = false, sizes = '(max-width: 760px) 100vw, 50vw' }: { id: string; className?: string; priority?: boolean; sizes?: string }) {
  const photo = photos.find(item => item.id === id);
  if (!photo) return null;
  const img = <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} height={photo.height} alt={photo.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" style={{ objectPosition: photo.position }} />;
  return <picture className={className}>{photo.avifSrcSet && <source type="image/avif" srcSet={photo.avifSrcSet} sizes={sizes} />}{img}</picture>;
}

function Gallery({ initialIndex, onClose }: { initialIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo: Photo = photos[index];
  const move = (direction: number) => setIndex(current => (current + direction + photos.length) % photos.length);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return <dialog ref={dialogRef} className="gallery-dialog" aria-labelledby="gallery-title" onCancel={onClose} onKeyDown={event => {
    if (event.key === 'Tab') {
      const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button')];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  }}>
    <div className="gallery-top"><h2 id="gallery-title">A look around the Nest</h2><button ref={closeRef} className="icon-button" onClick={onClose} aria-label="Close photo gallery"><X /></button></div>
    <div className="gallery-view"><button className="icon-button gallery-prev" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button><img key={photo.id} src={photo.src} srcSet={photo.srcSet} sizes="(max-width: 700px) 100vw, 85vw" width={photo.width} height={photo.height} alt={photo.alt} /><button className="icon-button gallery-next" onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button></div>
    <div className="gallery-caption" aria-live="polite" aria-atomic="true"><p>{photo.caption}</p><span>{index + 1} / {photos.length}</span></div>
    <div className="gallery-thumbs" aria-label="Choose a photo">{photos.map((item, i) => <button key={item.id} aria-label={`View photo ${i + 1}: ${item.caption}`} aria-pressed={index === i} onClick={() => setIndex(i)}><img src={item.srcSet.split(',')[0].trim().split(' ')[0]} alt="" width="100" height="70" loading="lazy" /></button>)}</div>
  </dialog>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !navRef.current?.contains(event.target) && !menuButton.current?.contains(event.target)) setMenuOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); };
  }, [menuOpen]);
  const openPhoto = (id: string) => { const i = photos.findIndex(photo => photo.id === id); if (i >= 0) setGalleryIndex(i); };
  const photoButton = (id: string, label: string, className = '') => <button className={`photo-button ${className}`} onClick={() => openPhoto(id)} aria-label={`View ${label} in the photo gallery`}><PropertyImage id={id} /><span className="photo-label">{label}<span aria-hidden="true">+</span></span></button>;
  const comfortIcons = { coffee: Coffee, trees: Trees, games: Gamepad2, home: House };
  return <div className="nordic-site">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <Brand />
      <button ref={menuButton} className="menu-toggle icon-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav ref={navRef} id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        <BookingLink placement="header" className="button-small">Plan your stay</BookingLink>
      </nav>
    </header>
    <main id="main">
      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><MapPin size={14} aria-hidden="true" /> BASYE, VIRGINIA · BRYCE RESORT AREA</p>
          <h1 id="hero-title">A mountain home.<br />For your <em>whole circle.</em></h1>
          <p className="hero-description">{familyStay.hero}</p>
          <div className="hero-actions"><BookingLink placement="hero" /><a href="#the-home" className="text-link">Explore the Nest</a></div>
          <p className="hero-note">4,100 sq ft of together time. A little space of your own.</p>
        </div>
        <div className="hero-photos">
          <div className="hero-main-photo"><PropertyImage id="exterior" priority sizes="(max-width: 760px) 100vw, 48vw" /><span className="hero-photo-tag"><NestMark />WELCOME TO THE NEST</span></div>
          <div className="hero-detail-photo"><PropertyImage id="library" sizes="(max-width: 760px) 42vw, 20vw" /><span>Find your quiet corner.</span></div>
        </div>
        <div className="hero-bottom"><span>GATHER WELL. REST DEEPLY.</span><a href="#the-home" aria-label="Discover the home"><ChevronDown size={20} /></a><span>SHENANDOAH MOUNTAINS, VIRGINIA</span></div>
      </section>
      <div className="facts-bar" aria-label="Property at a glance"><p>Your whole home,<br /><strong>all together.</strong></p><dl>{property.facts.map(fact => <div key={fact.label}><dt>{fact.value}</dt><dd>{fact.label}</dd></div>)}</dl><span className="facts-detail">Three levels.<br />A separate apartment.<br />One memorable stay.</span></div>

      <section id="the-home" className="section home-section" aria-labelledby="home-title">
        <div className="section-intro"><p className="eyebrow">THE ART OF COMING TOGETHER</p><div><h2 id="home-title">Room for everyone.<br /><em>Time for each other.</em></h2><p>{familyStay.introduction}</p></div></div>
        <div className="living-story">
          {photoButton('living', 'The fireside living room', 'living-photo')}
          <div className="living-copy"><Flame size={30} strokeWidth={1.2} aria-hidden="true" /><p className="eyebrow">AT THE HEART OF THE HOUSE</p><h3>Come in.<br />Make yourself at home.</h3><p>Cathedral ceilings. A floor-to-ceiling stone fireplace. Sofas made for the conversations that carry on long after dinner. This is where your people come together.</p><div className="home-detail"><Coffee size={22} aria-hidden="true" /><p>Three coffee areas, an espresso machine, and every reason to linger over the first cup.</p></div>{photoButton('kitchen', 'The chef’s kitchen', 'kitchen-photo')}<p className="small-copy">A stocked kitchen and a dining table that expands to seat 12.</p></div>
        </div>
        <div className="comfort-grid">{comforts.map(item => { const Icon = comfortIcons[item.icon]; return <article key={item.title}><Icon strokeWidth={1.3} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div>
        <div className="home-extras"><span><PlugZap size={18} aria-hidden="true" />Garage & EV charging</span><span>Wi-Fi & workspace</span><span>Washer & dryer</span><span>Air conditioning</span><span>Pet-friendly stays</span></div>
      </section>

      <section id="at-home" className="evenings-section" aria-labelledby="evenings-title">
        <div className="section evening-inner"><div className="section-intro"><p className="eyebrow">THE BEST PLANS ARE ALREADY HERE</p><div><h2 id="evenings-title">Stay in.<br /><em>Make a night of it.</em></h2><p>There’s a whole evening downstairs. A little friendly competition, a favorite film, and no need to decide who’s driving home.</p></div></div>
          <div className="evening-grid"><article>{photoButton('game-room', 'The game room')}<div className="feature-copy"><Gamepad2 size={22} aria-hidden="true" /><div><h3>One more game?</h3><p>Pool, ping-pong, Skeeball, Ms. Pac-Man, electronic darts, and a retro Sega Genesis. Something for every generation.</p></div></div></article><article>{photoButton('theater', 'Your private movie theater')}<div className="feature-copy"><Film size={22} aria-hidden="true" /><div><h3>Dim the lights. Pass the popcorn.</h3><p>A separate, dedicated theater room with comfortable seating. Dark, moody, and made for movie night.</p></div></div></article></div>
        </div>
      </section>

      <section id="patio" className="section outdoor-section" aria-labelledby="outdoor-title"><div className="outdoor-heading"><p className="eyebrow">OUTSIDE, AT YOUR OWN PACE</p><h2 id="outdoor-title">A soak. A seat.<br /><em>A sky full of stars.</em></h2><p>{patio.description}</p></div><div className="outdoor-grid">{patio.amenities.map(item => <article key={item.id}>{photoButton(item.id, item.name)}<h3>{item.name}</h3><p>{item.text}</p></article>)}</div></section>

      <section id="your-stay" className="stay-section" aria-labelledby="bedrooms-title"><div className="section"><div className="section-intro"><p className="eyebrow">TOGETHER, WITH A LITTLE ROOM OF YOUR OWN</p><div><h2 id="bedrooms-title">Find your<br /><em>place to unwind.</em></h2><p>{familyStay.bedrooms.split('\n').map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>)}</p></div></div><div className="bedroom-grid">{bedrooms.map(room => <article key={room.id}>{photoButton(room.id, room.name)}<h3>{room.name}</h3><p className="bed-info"><BedDouble size={17} aria-hidden="true" />{room.bed}</p><p className="small-copy">{room.note}</p></article>)}</div><p className="sleeping-note">The upstairs loft adds a double and single bed; the library has a queen sleeper sofa. Review the full sleeping arrangements on Airbnb to find the right fit for your group of up to 14 guests.</p>
        <div className="apartment-story">{photoButton('apartment', 'The separate apartment')}<div><p className="eyebrow">A LITTLE MORE INDEPENDENCE</p><h3>A whole extra<br />place to settle in.</h3><p>The lower-level apartment is included in your whole-home stay. Its own exterior entrance, queen bedroom, living room, full bath, and kitchenette give your group another comfortable retreat.</p><p className="small-copy">TV · Electric fireplace · Mini fridge · Coffee bar</p></div></div>
      </div></section>

      <section id="photos" className="section gallery-section" aria-labelledby="photos-title"><div className="gallery-heading"><div><p className="eyebrow">A CLOSER LOOK</p><h2 id="photos-title">Every room.<br /><em>Another reason to stay.</em></h2></div><button className="button button-outline" onClick={() => setGalleryIndex(0)}>View all {photos.length} photos</button></div><div className="photo-strip">{photoButton('library','The library & music room')}{photoButton('loft','The upstairs loft')}{photoButton('deck','The deck among the trees')}</div></section>

      <section id="explore" className="area-section" aria-labelledby="area-title"><div className="section"><div className="area-heading"><div><p className="eyebrow">YOUR SHENANDOAH ADDRESS</p><h2 id="area-title">The mountain is calling.<br /><em>The Nest is waiting.</em></h2></div><p>A home in the Bryce Resort area of Basye, Virginia. Head out for a day on the slopes, trails, or fairways. Come home to your own kind of evening.</p></div><div className="activity-grid">{activities.map(item => <article key={item.id}><p className="eyebrow">{item.season}</p><h3>{item.title}</h3><p>{item.text}</p><ExternalLink href={item.url}>{item.linkLabel}</ExternalLink></article>)}</div><p className="small-copy resort-note">Resort activities, tickets, rentals, and tee times are separate. Check Bryce Resort for current conditions and availability.</p>
        <div id="lake-laura" className="lake-story">{photoButton('lake','Lake Laura')}<div><Waves size={26} aria-hidden="true" /><p className="eyebrow">LAKE DAYS & WOODED WALKS</p><h3>A different<br />kind of blue.</h3><p>Take the approximately 2.5-mile Lake Laura loop for water views and time in the trees. Swimming, beach access, and paddle rentals are seasonal resort offerings with separate fees and access rules.</p><ExternalLink href={links.lakeLaura}>Explore Lake Laura</ExternalLink></div></div>
        <details className="nearby-details"><summary>More to explore in the Valley<ChevronDown size={19} aria-hidden="true" /></summary><div className="recommendations">{recommendations.map(item => <article key={item.name}><p className="eyebrow">{item.category}</p><h3>{item.name}</h3><p>{item.text}</p><ExternalLink href={item.url}>{item.label}</ExternalLink></article>)}</div></details>
      </div></section>

      <section className="section host-section" aria-labelledby="host-title"><div className="host-symbol"><NestMark /><span>MAKE YOURSELF<br />AT HOME.</span></div><div><p className="eyebrow">A FAMILY HOME, SHARED WITH YOU</p><h2 id="host-title">Our happy place.<br /><em>Your next gathering.</em></h2><p>Hosted by Cindy, with co-host Abbie, The Nordic Nest is a family’s happy place in the Shenandoah mountains. With four sons and eight grandchildren, Cindy’s family knows a thing or two about bringing everyone together.</p><p>They love the year-round adventures here: skiing, biking, boating, golf, hiking, and the moments in between. Now, they’re opening the door to your family’s memories, too.</p><span className="host-signoff">Welcome to the Nest.</span></div></section>

      <section className="section faq-section" aria-labelledby="faq-title"><div><p className="eyebrow">THE PRACTICAL DETAILS</p><h2 id="faq-title">Before you<br /><em>make yourself at home.</em></h2></div><div className="faq-list">{faqs.map(item => <details key={item.question}><summary>{item.question}<ChevronDown size={19} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>

      <section className="booking-section" aria-labelledby="booking-title"><div className="booking-copy"><p className="eyebrow">BRING EVERYONE YOU CALL YOUR PEOPLE</p><h2 id="booking-title">There’s room<br /><em>for you here.</em></h2><p>14 guests. Four bedrooms. One mountain home.</p><BookingLink placement="closing" /><p className="small-copy">Live availability, pricing, and reservations on Airbnb.</p></div><PropertyImage id="exterior" sizes="(max-width: 760px) 100vw, 45vw" /></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><Brand /><div><p>Basye, Virginia · Shenandoah Valley</p><p className="small-copy">An independently hosted home. Resort activities are operated separately by Bryce Resort.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Nordic Nest</span><Soundtrack /><AnalyticsPrivacy /></div></footer>
    <div className="mobile-booking"><div><strong>The Nordic Nest</strong><span>14 guests · 4 bedrooms</span></div><div id="mobile-sound-slot" /><BookingLink placement="mobile">Check availability</BookingLink></div>
    {galleryIndex !== null && <Gallery initialIndex={galleryIndex} onClose={() => setGalleryIndex(null)} />}
  </div>;
}
