import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  X,
} from 'lucide-react';

type Category = 'All' | 'Hair' | 'Skin' | 'Makeup' | 'Draping';

type Service = {
  name: string;
  category: Category;
  description: string;
  image: string;
  note?: string;
};

type GalleryItem = {
  title: string;
  category: Exclude<Category, 'All'>;
  image: string;
  alt: string;
};

const whatsappNumber = '917020562080';
const heroImage = '/assets/images/hero/IMG-20261012-WA0037.jpg';
const authenticGalleryImage = '/assets/images/gallery/IMG-20261012-WA0023.jpg';

const services: Service[] = [
  { name: 'Haircut & Styling', category: 'Hair', description: 'A considered cut and finish shaped around your personal style.', image: '/assets/images/services/haircut.jpeg', note: 'Haircut is confirmed. U-cut, V-cut, step, layer, feather, bob and front bangs are examples to enquire about.' },
  { name: 'Hair Spa', category: 'Hair', description: 'A relaxing hair-care ritual for a refreshed, cared-for feel.', image: '/assets/images/services/hair-spa.jpeg' },
  { name: 'Hair Straightening', category: 'Hair', description: 'Discuss your desired finish and the right treatment approach.', image: '/assets/images/services/hair-straightening.jpeg' },
  { name: 'Hair Colouring', category: 'Hair', description: 'Colour consultation and salon care for a look that feels like you.', image: '/assets/images/services/hair-colouring.jpeg' },
  { name: 'Facial', category: 'Skin', description: 'A gentle beauty treatment designed for a calm, cared-for feeling.', image: '/assets/images/services/facial.jpeg' },
  { name: 'Bleach Service', category: 'Skin', description: 'Enquire about a suitable bleach service for your preferences.', image: '/assets/images/services/bleach.jpeg' },
  { name: 'Eyebrow Shaping', category: 'Skin', description: 'Neat, thoughtful shaping to frame your natural features.', image: '/assets/images/services/eyebrow.jpeg' },
  { name: 'Threading', category: 'Skin', description: 'Enquire about precise threading for brows and facial areas.', image: '/assets/images/services/threading.png' },
  { name: 'Waxing', category: 'Skin', description: 'Enquire about waxing services for your visit.', image: '/assets/images/services/waxing.jpeg' },
  { name: 'Bridal Makeup', category: 'Makeup', description: 'A thoughtful bridal look for your special celebration.', image: '/assets/images/services/bridal-makeup.jpeg' },
  { name: 'HD Makeup', category: 'Makeup', description: 'Occasion makeup tailored to the mood and details of your event.', image: '/assets/images/services/HD-makeup.jpeg' },
  { name: '3D Makeup', category: 'Makeup', description: 'Enquire about a dimensional occasion makeup look.', image: '/assets/images/services/3D-makeup.jpeg' },
  { name: 'Saree Draping', category: 'Draping', description: 'Elegant saree draping to complete your occasion-ready look.', image: '/assets/images/services/saree-draping.jpeg' },
];

const gallery: GalleryItem[] = [
  { title: 'A moment of celebration', category: 'Makeup', image: authenticGalleryImage, alt: 'Bhairavi in traditional attire and jewellery, supplied by the owner' },
  { title: 'Hair styling', category: 'Hair', image: '/assets/images/services/haircut.jpeg', alt: 'Illustrative salon hair styling' },
  { title: 'The hair spa ritual', category: 'Hair', image: '/assets/images/services/hair-spa.jpeg', alt: 'Illustrative hair spa service' },
  { title: 'Bridal beauty', category: 'Makeup', image: '/assets/images/services/bridal-makeup.jpeg', alt: 'Illustrative traditional bridal makeup' },
  { title: 'Saree details', category: 'Draping', image: '/assets/images/services/saree-draping.jpeg', alt: 'Illustrative Indian saree styling' },
  { title: 'A calm skin ritual', category: 'Skin', image: '/assets/images/services/facial.jpeg', alt: 'Illustrative facial treatment' },
];

const categories: Category[] = ['All', 'Hair', 'Skin', 'Makeup', 'Draping'];
const confirmedServices = services.map((service) => service.name);

function openWhatsApp(message: string) {
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

type SafeImageProps = {
  src: string;
  alt: string;
  loading?: 'lazy' | 'eager';
};

function SafeImage({ src, alt, loading = 'lazy' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className="image-placeholder" role="img" aria-label={`${alt}. Image placeholder — replace with an authentic parlour photo.`}><Sparkles size={18} /><span>Image placeholder</span></div>;
  }

  return <img src={src} alt={alt} loading={loading} referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<Category>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [formMessage, setFormMessage] = useState('');
  const filteredGallery = galleryFilter === 'All' ? gallery : gallery.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal-up, .reveal-image').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
        setLightboxIndex(null);
      }
      if (lightboxIndex !== null && event.key === 'ArrowRight') setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
      if (lightboxIndex !== null && event.key === 'ArrowLeft') setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredGallery.length, lightboxIndex]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const service = String(form.get('service') || '').trim();
    const date = String(form.get('date') || '').trim();
    const request = String(form.get('request') || '').trim();
    if (!name || !service) {
      setFormMessage('Please add your name and choose a service.');
      return;
    }
    const message = `Namaste Bhairavi Beauty Parlour,\n\nI would like to send an appointment request.\nName: ${name}\nDesired service: ${service}${date ? `\nPreferred date: ${date}` : ''}${request ? `\nSpecial request: ${request}` : ''}\n\nPlease let me know availability. I understand this is a request, not a confirmed booking.`;
    openWhatsApp(message);
    setFormMessage('Your request is ready in WhatsApp. Please send it there to contact the parlour.');
    event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <button className="wordmark" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span className="wordmark-mark">B</span>
          <span className="wordmark-copy"><strong>Bhairavi Beauty Parlour</strong><small>भैरवी ब्युटी पार्लर</small></span>
        </button>
        <nav className={`desktop-nav ${menuOpen ? 'desktop-nav--open' : ''}`} aria-label="Main navigation">
          {['home', 'services', 'gallery', 'offers', 'about', 'contact'].map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}
        </nav>
        <div className="header-actions">
          <button className="header-whatsapp" onClick={() => openWhatsApp('Namaste, I would like to enquire about Bhairavi Beauty Parlour.')}> <MessageCircle size={16} /> <span>WhatsApp us</span></button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-pad">
          <div className="hero-copy reveal-up">
            <p className="eyebrow"><span /> Nimgali · Deola · Nashik</p>
            <h1><span className="hero-brand-title">Bhairavi Beauty Parlour</span><em>Beauty, with a little more feeling.</em></h1>
            <p className="hero-marathi">भैरवी ब्युटी पार्लर · तुमच्या सौंदर्यासाठी एक सुंदर जागा</p>
            <p className="hero-description">Thoughtful beauty services for everyday moments, celebrations, and everything in between. Welcome to Bhairavi Beauty Parlour.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('services')}>Explore services <ArrowRight size={17} /></button>
              <button className="button button-quiet" onClick={() => openWhatsApp('Namaste, I would like to enquire about your beauty services.')}>Book on WhatsApp <MessageCircle size={17} /></button>
            </div>
            <div className="hero-note"><CircleCheck size={17} /><span>Simple, personal beauty care in English & Marathi</span></div>
          </div>
          <div className="hero-visual reveal-image">
            <div className="hero-image-frame"><SafeImage src={heroImage} alt="Bhairavi in traditional attire, supplied by the owner" loading="eager" /></div>
            <div className="hero-caption"><span>01</span><span className="caption-line" /><span>Beauty, your way</span></div>
            <div className="hero-badge"><Sparkles size={17} /><span>Feel<br /><strong>beautiful</strong></span></div>
          </div>
          <div className="scroll-cue"><span>Scroll to explore</span><span className="scroll-line" /></div>
        </section>

        <section className="intro-strip">
          <div><span className="strip-number">01</span><strong>A beauty ritual that feels like you</strong></div>
          <p>From a fresh haircut to occasion-ready makeup, choose the service that fits your day.</p>
          <button onClick={() => scrollTo('about')} aria-label="Learn more about Bhairavi Beauty Parlour"><ArrowRight /></button>
        </section>

        <section id="services" className="section section-pad services-section">
          <div className="section-heading reveal-up"><div><p className="eyebrow">The service edit</p><h2>Made for your<br /><em>kind of beautiful.</em></h2></div><p>Explore our considered selection of hair, skin, makeup and draping services. Tap any service to learn more.</p></div>
          <div className="service-grid">
            {services.map((service, index) => <button className={`service-card service-card-${index + 1} reveal-up`} key={service.name} onClick={() => setSelectedService(service)} style={{ animationDelay: `${index * 45}ms` }}>
              <div className="service-image"><SafeImage src={service.image} alt={`${service.name} — illustrative service image`} /><span className="service-index">0{index + 1}</span></div>
              <div className="service-card-copy"><span className="service-category">{service.category}</span><h3>{service.name}</h3><p>{service.description}</p><span className="text-link">Enquire on WhatsApp <ArrowRight size={15} /></span></div>
            </button>)}
          </div>
          <div className="service-more"><div><Sparkles size={20} /><strong>More beauty services are available.</strong></div><span>इतर सेवांसाठी WhatsApp वर संपर्क करा.</span><button className="button button-outline" onClick={() => openWhatsApp('Namaste, I would like to know about more beauty services.')}>Ask on WhatsApp <MessageCircle size={16} /></button></div>
        </section>

        <section id="gallery" className="section section-tint section-pad">
          <div className="section-heading gallery-heading reveal-up"><div><p className="eyebrow">A little inspiration</p><h2>Moments of<br /><em>beauty.</em></h2></div><p>Illustrative imagery alongside a photo shared by the owner. Authentic parlour photographs can be added as the collection grows.</p></div>
          <div className="filter-row" role="tablist" aria-label="Gallery categories">{categories.map((category) => <button className={galleryFilter === category ? 'filter-active' : ''} key={category} onClick={() => { setGalleryFilter(category); setLightboxIndex(null); }} role="tab" aria-selected={galleryFilter === category}>{category}</button>)}</div>
          <div className="gallery-grid">{filteredGallery.map((item, index) => <button className={`gallery-item gallery-item-${index + 1}`} key={item.title} onClick={() => setLightboxIndex(index)}><SafeImage src={item.image} alt={item.alt} /><span className="gallery-overlay"><span>{item.title}</span><span className="gallery-plus">+</span></span></button>)}</div>
        </section>

        <section id="offers" className="offer-section section-pad">
          <div className="offer-card reveal-up"><div className="offer-orbit" /><div className="offer-content"><p className="eyebrow eyebrow-light">A note from us</p><h2>Good beauty<br /><em>takes its time.</em></h2><p>Contact us for current offers and service prices.</p><p className="offer-marathi">सध्याच्या ऑफर्स आणि दरांसाठी संपर्क करा.</p><button className="button button-light" onClick={() => openWhatsApp('Namaste, please share the current offers and service prices at Bhairavi Beauty Parlour.')}>Enquire for details <ArrowRight size={17} /></button></div><div className="offer-detail"><Star size={19} fill="currentColor" /><span>Current offers<br /><strong>available on enquiry</strong></span></div></div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="about-aside"><span className="vertical-label">THE BHairavi WAY</span><div className="about-symbol">B</div></div>
          <div className="about-copy"><p className="eyebrow">About the parlour</p><h2>Come as you are.<br /><em>Leave feeling lovely.</em></h2><p>Bhairavi Beauty Parlour is a welcoming local beauty space in Nimgali, Deola, Nashik. We offer hair, skin, makeup and saree draping services for everyday care and special occasions.</p><p>Choose what feels right for you, ask us anything, and let’s make your visit a comfortable one.</p><div className="about-signoff"><span className="sign-line" /><span>भैरवी ब्युटी पार्लर<br /><small>निमगळी, देवळा</small></span></div></div>
          <div className="about-photo"><SafeImage src={authenticGalleryImage} alt="Bhairavi in traditional attire, supplied by the owner" /><span>Authentic photo<br /><small>shared by the owner</small></span></div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="contact-heading"><p className="eyebrow eyebrow-light">Let’s plan your visit</p><h2>Whenever you’re ready,<br /><em>we’re here.</em></h2><p>Send an appointment request on WhatsApp. The parlour will confirm availability directly with you.</p></div>
          <form className="appointment-form" onSubmit={handleAppointment}><div className="form-title"><span>02</span><div><strong>Appointment request</strong><small>Not a confirmed booking</small></div></div><label>Your name <input name="name" required placeholder="How should we call you?" /></label><label>Desired service <select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{confirmedServices.map((service) => <option key={service}>{service}</option>)}</select></label><div className="form-row"><label>Preferred date <input name="date" type="date" /></label><label>Message <input name="request" placeholder="Anything we should know?" /></label></div><button className="button button-light button-submit" type="submit">Send request on WhatsApp <MessageCircle size={17} /></button>{formMessage && <p className="form-message" role="status">{formMessage}</p>}</form>
        </section>

        <section className="location-section section-pad"><div className="location-card"><div className="location-icon"><MapPin /></div><div><p className="eyebrow">Find us</p><h3>Bhairavi Beauty Parlour</h3><p>Nimgali, Deola, Nashik<br />Maharashtra, India</p></div><a className="button button-outline" href="https://www.google.com/maps/search/?api=1&query=Nimgali%2C%20Deola%2C%20Nashik" target="_blank" rel="noreferrer">Get directions <ArrowRight size={16} /></a></div><div className="contact-details"><a href="tel:+917020562080"><Phone size={17} /> +91 7020562080</a><span><Clock3 size={17} /> Service times by appointment</span><span><MessageCircle size={17} /> WhatsApp preferred</span></div></section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><button className="wordmark wordmark-footer" onClick={() => scrollTo('home')}><span className="wordmark-mark">B</span><span className="wordmark-copy"><strong>Bhairavi Beauty Parlour</strong><small>भैरवी ब्युटी पार्लर</small></span></button><p>तुमच्या सौंदर्यासाठी एक सुंदर जागा</p></div><div className="footer-links"><span>Explore</span>{['services', 'gallery', 'offers', 'contact'].map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}</div><div className="footer-contact"><span>Say hello</span><a href="tel:+917020562080">+91 7020562080</a><button onClick={() => openWhatsApp('Namaste, I would like to enquire about Bhairavi Beauty Parlour.')}><MessageCircle size={15} /> WhatsApp</button></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Bhairavi Beauty Parlour</span><span>Nimgali · Deola · Nashik</span><Instagram size={16} /></div></footer>

      <button className="floating-whatsapp" onClick={() => openWhatsApp('Namaste, I would like to enquire about Bhairavi Beauty Parlour.')} aria-label="Contact Bhairavi Beauty Parlour on WhatsApp"><MessageCircle size={23} /><span>Chat with us</span></button>

      {selectedService && <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedService(null)}><div className="service-modal" role="dialog" aria-modal="true" aria-labelledby="service-modal-title" onMouseDown={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedService(null)} aria-label="Close service details"><X /></button><SafeImage src={selectedService.image} alt={`${selectedService.name} — illustrative service image`} /><div className="modal-copy"><span className="service-category">{selectedService.category}</span><h2 id="service-modal-title">{selectedService.name}</h2><p>{selectedService.description}</p>{selectedService.note && <p className="modal-note"><CircleCheck size={16} /> {selectedService.note}</p>}<button className="button button-primary" onClick={() => openWhatsApp(`Namaste, I would like to enquire about ${selectedService.name} at Bhairavi Beauty Parlour.`)}>Enquire on WhatsApp <MessageCircle size={17} /></button></div></div></div>}

      {lightboxIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onMouseDown={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length); }} aria-label="Previous image"><ChevronLeft /></button><div className="lightbox-content" onMouseDown={(event) => event.stopPropagation()}><SafeImage src={filteredGallery[lightboxIndex].image} alt={filteredGallery[lightboxIndex].alt} loading="eager" /><p>{filteredGallery[lightboxIndex].title}</p></div><button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % filteredGallery.length); }} aria-label="Next image"><ChevronRight /></button></div>}
    </div>
  );
}

export default App;
