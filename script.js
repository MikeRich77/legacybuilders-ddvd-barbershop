(() => {
  'use strict';

  /* ---------- Traducciones ---------- */
  const translations = {
    es: {
      'nav.services': 'Servicios',
      'nav.gallery': 'Galería',
      'nav.team': 'Barbero',
      'nav.reviews': 'Opiniones',
      'nav.contact': 'Contacto',
      'cta.book': 'Reservar cita',
      'cta.book_whatsapp': 'Reservar por WhatsApp',
      'cta.call': 'Llamar ahora',
      'cta.view_services': 'Ver servicios',
      'cta.consult': 'Consultar ahora',
      'aria.menu_open': 'Abrir menú',
      'aria.menu_close': 'Cerrar menú',
      'aria.brand': "D'DVD Barber Shop — inicio",
      'aria.lang_group': 'Selector de idioma',
      'hero.title': 'Estilo, precisión y actitud en cada corte.',
      'hero.subtitle': 'La barbería de referencia en Estepona: cortes de precisión, barbas cuidadas al detalle y un ambiente que no encontrarás en ningún otro sitio.',
      'hero.stat1_label': 'Valoración en Google',
      'hero.stat3_value': '100% profesional',
      'hero.stat3_label': 'Higiene y detalle',
      'hero.scroll_cue': 'Bajar a servicios',
      'section.services.eyebrow': 'Servicios',
      'section.services.title': 'Cuidado de precisión, a tu medida',
      'section.services.subtitle': 'Precios orientativos. Consulta disponibilidad y detalles exactos en el local.',
      'service.haircut.name': 'Corte de pelo',
      'service.haircut.desc': 'Corte adaptado a tu estilo, acabado con máquina y tijera para un resultado impecable.',
      'service.beard.name': 'Arreglo de barba',
      'service.beard.desc': 'Perfilado y línea de barba con navaja, toalla caliente y productos profesionales.',
      'service.combo.badge': 'Más pedido',
      'service.combo.name': 'Corte + Barba',
      'service.combo.desc': 'El combo completo: corte de precisión y barba perfilada en una sola sesión.',
      'service.shave.name': 'Afeitado clásico',
      'service.shave.desc': 'Afeitado a navaja con toalla caliente, al más puro estilo barbershop tradicional.',
      'service.lineup.name': 'Diseño / Line up',
      'service.lineup.desc': 'Líneas nítidas y diseños personalizados a máquina para rematar tu look.',
      'service.cta.title': '¿No sabes qué elegir?',
      'service.cta.desc': 'Cuéntanos qué buscas y te recomendamos el servicio ideal para ti.',
      'section.gallery.eyebrow': 'Galería',
      'section.gallery.title': 'Nuestro espacio',
      'section.gallery.subtitle': 'Mármol blanco, cuero rojo y luz violeta: así es D\'DVD Barber Shop por dentro.',
      'section.gallery.note': '(Ya incluye fotos reales del local — el resto son de referencia hasta la sesión fotográfica oficial.)',
      'gallery.chairs.caption': 'Sillón y carrito de herramientas',
      'gallery.sofa.caption': 'Sofá y sala de espera',
      'gallery.ambience.caption': 'Ambiente e iluminación',
      'gallery.station.caption': 'Estación de trabajo',
      'gallery.tools.caption': 'Herramientas de precisión',
      'gallery.counter.caption': 'Mostrador y detalles',
      'section.why.eyebrow': 'Por qué elegirnos',
      'section.why.title': 'El detalle marca la diferencia',
      'section.why.subtitle': 'Cuidamos cada parte del proceso para que tu visita sea impecable, de principio a fin.',
      'why.hygiene.title': 'Higiene y materiales premium',
      'why.hygiene.desc': 'Herramientas esterilizadas y productos profesionales en cada servicio.',
      'why.personal.title': 'Atención personalizada',
      'why.personal.desc': 'Cada corte se adapta a tu tipo de rostro, cabello y estilo de vida.',
      'why.ambience.title': 'Ambiente único',
      'why.ambience.desc': 'Mármol, cuero y luz LED violeta: un espacio pensado para disfrutar tu visita.',
      'why.pro.title': 'Profesionales con experiencia',
      'why.pro.desc': 'Barberos formados y en constante actualización de técnicas.',
      'section.team.eyebrow': 'Sobre el barbero',
      'section.team.title': 'La persona detrás de este corte',
      'section.team.subtitle': 'Un único profesional se ocupa de tu cita de principio a fin, sin prisas y con atención 100% personalizada.',
      'team.role.founder': 'Barbero fundador',
      'team.david.bio': "Más de 10 años dedicados al oficio, especializado en fades, diseño de barba y afeitado clásico a navaja. Atiende personalmente cada cita en D'DVD Barber Shop, cuidando cada detalle de principio a fin.",
      'section.reviews.eyebrow': 'Opiniones',
      'section.reviews.title': 'Lo que dicen nuestros clientes',
      'section.reviews.subtitle': 'Testimonios de ejemplo con nombres ficticios.',
      'section.reviews.note': '(Reseñas reales de Google próximamente.)',
      'review.role': 'Cliente habitual',
      'review1.text': '"Sin duda una de las barberías más concurridas de la ciudad, y con razón. El ambiente y el trato son excelentes."',
      'review2.text': '"Cortes personalizados y muy buena atención. Se nota que cuidan cada detalle, desde la barba hasta el ambiente."',
      'review3.text': '"Buen ambiente, buena música y un resultado siempre impecable. Mi barbería de referencia en Estepona."',
      'aria.stars': '5 de 5 estrellas',
      'aria.review_prev': 'Opinión anterior',
      'aria.review_next': 'Siguiente opinión',
      'testimonial.dot_label': 'Ver opinión',
      'section.contact.eyebrow': 'Contacto',
      'section.contact.title': 'Ubícanos y reserva tu cita',
      'section.contact.subtitle': 'Te esperamos en el corazón de Estepona.',
      'contact.address.title': 'Dirección',
      'contact.hours.title': 'Horario',
      'schedule.weekdays': 'Lunes – Viernes',
      'schedule.saturday': 'Sábado',
      'schedule.sunday': 'Domingo',
      'schedule.closed': 'Cerrado',
      'contact.hours.note': 'Horario de ejemplo, sujeto a confirmación en el local.',
      'contact.phone.title': 'Teléfono',
      'contact.phone.note': '(número de ejemplo)',
      'contact.map.title': "Mapa de ubicación de D'DVD Barber Shop en C. Granada 14, Estepona",
      'footer.tagline': 'Estilo, precisión y actitud en cada corte.',
      'footer.nav_heading': 'Navegación',
      'footer.contact_heading': 'Contacto',
      'footer.copyright': 'Todos los derechos reservados.',
      'footer.disclaimer': 'Sitio de demostración de portfolio. Teléfono, reseñas y horario son contenidos de ejemplo con fines ilustrativos. Diseño y desarrollo: Legacy Builders.',
      'aria.back_to_top': 'Volver arriba',
      'aria.lightbox_close': 'Cerrar',
      'aria.lightbox_dialog': 'Vista ampliada de imagen',
    },
    en: {
      'nav.services': 'Services',
      'nav.gallery': 'Gallery',
      'nav.team': 'Barber',
      'nav.reviews': 'Reviews',
      'nav.contact': 'Contact',
      'cta.book': 'Book now',
      'cta.book_whatsapp': 'Book via WhatsApp',
      'cta.call': 'Call now',
      'cta.view_services': 'View services',
      'cta.consult': 'Ask us now',
      'aria.menu_open': 'Open menu',
      'aria.menu_close': 'Close menu',
      'aria.brand': "D'DVD Barber Shop — home",
      'aria.lang_group': 'Language selector',
      'hero.title': 'Style, precision and attitude in every cut.',
      'hero.subtitle': "The go-to barbershop in Estepona: precision cuts, carefully groomed beards and an atmosphere you won't find anywhere else.",
      'hero.stat1_label': 'Google rating',
      'hero.stat3_value': '100% professional',
      'hero.stat3_label': 'Hygiene & attention to detail',
      'hero.scroll_cue': 'Scroll to services',
      'section.services.eyebrow': 'Services',
      'section.services.title': 'Precision grooming, tailored to you',
      'section.services.subtitle': 'Prices are a guide only. Check availability and exact details in-store.',
      'service.haircut.name': 'Haircut',
      'service.haircut.desc': 'A cut tailored to your style, finished with clippers and scissors for a flawless result.',
      'service.beard.name': 'Beard trim',
      'service.beard.desc': 'Beard shaping and lining with a razor, hot towel and professional products.',
      'service.combo.badge': 'Most popular',
      'service.combo.name': 'Cut + Beard',
      'service.combo.desc': 'The full combo: precision haircut and shaped beard in a single session.',
      'service.shave.name': 'Classic shave',
      'service.shave.desc': 'Traditional straight-razor shave with a hot towel, classic barbershop style.',
      'service.lineup.name': 'Design / Line up',
      'service.lineup.desc': "Crisp lines and custom clipper designs to finish off your look.",
      'service.cta.title': 'Not sure what to choose?',
      'service.cta.desc': "Tell us what you're after and we'll recommend the right service for you.",
      'section.gallery.eyebrow': 'Gallery',
      'section.gallery.title': 'Our space',
      'section.gallery.subtitle': 'White marble, red leather and violet light: this is D\'DVD Barber Shop from the inside.',
      'section.gallery.note': '(Now includes real shop photos — the rest are reference images until the official photoshoot.)',
      'gallery.chairs.caption': 'Chair & tool cart',
      'gallery.sofa.caption': 'Sofa & waiting area',
      'gallery.ambience.caption': 'Ambience & lighting',
      'gallery.station.caption': 'Work station',
      'gallery.tools.caption': 'Precision tools',
      'gallery.counter.caption': 'Counter & details',
      'section.why.eyebrow': 'Why choose us',
      'section.why.title': 'The details make the difference',
      'section.why.subtitle': 'We take care of every step so your visit is flawless from start to finish.',
      'why.hygiene.title': 'Hygiene & premium materials',
      'why.hygiene.desc': 'Sterilised tools and professional products in every service.',
      'why.personal.title': 'Personalised attention',
      'why.personal.desc': 'Every cut is adapted to your face shape, hair type and lifestyle.',
      'why.ambience.title': 'A unique atmosphere',
      'why.ambience.desc': 'Marble, leather and violet LED light: a space designed to make your visit enjoyable.',
      'why.pro.title': 'Experienced professionals',
      'why.pro.desc': 'Trained barbers constantly updating their technique.',
      'section.team.eyebrow': 'About the barber',
      'section.team.title': 'The person behind this cut',
      'section.team.subtitle': 'One dedicated professional handles your visit from start to finish, with fully personalised attention.',
      'team.role.founder': 'Founding barber',
      'team.david.bio': "Over 10 years dedicated to the craft, specialised in fades, beard design and classic razor shaves. He personally attends every appointment at D'DVD Barber Shop, taking care of every detail from start to finish.",
      'section.reviews.eyebrow': 'Reviews',
      'section.reviews.title': 'What our clients say',
      'section.reviews.subtitle': 'Example testimonials with fictitious names.',
      'section.reviews.note': '(Real Google reviews coming soon.)',
      'review.role': 'Regular client',
      'review1.text': '"Without a doubt one of the busiest barbershops in the city, and for good reason. The atmosphere and service are excellent."',
      'review2.text': '"Personalised cuts and great attention. You can tell they care about every detail, from the beard to the atmosphere."',
      'review3.text': '"Great atmosphere, good music and always a flawless result. My go-to barbershop in Estepona."',
      'aria.stars': '5 out of 5 stars',
      'aria.review_prev': 'Previous review',
      'aria.review_next': 'Next review',
      'testimonial.dot_label': 'View review',
      'section.contact.eyebrow': 'Contact',
      'section.contact.title': 'Find us & book your visit',
      'section.contact.subtitle': "We're waiting for you in the heart of Estepona.",
      'contact.address.title': 'Address',
      'contact.hours.title': 'Hours',
      'schedule.weekdays': 'Monday – Friday',
      'schedule.saturday': 'Saturday',
      'schedule.sunday': 'Sunday',
      'schedule.closed': 'Closed',
      'contact.hours.note': 'Example schedule, subject to confirmation in-store.',
      'contact.phone.title': 'Phone',
      'contact.phone.note': '(example number)',
      'contact.map.title': "Map showing D'DVD Barber Shop location at C. Granada 14, Estepona",
      'footer.tagline': 'Style, precision and attitude in every cut.',
      'footer.nav_heading': 'Navigation',
      'footer.contact_heading': 'Contact',
      'footer.copyright': 'All rights reserved.',
      'footer.disclaimer': 'Portfolio demo website. Phone number, reviews and schedule are example content for illustrative purposes. Design & development: Legacy Builders.',
      'aria.back_to_top': 'Back to top',
      'aria.lightbox_close': 'Close',
      'aria.lightbox_dialog': 'Enlarged image view',
    },
  };

  const LANG_KEY = 'ddvd-lang';
  let currentLang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'es';

  const t = (key) => (translations[currentLang] && translations[currentLang][key]) || translations.es[key] || key;

  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) { /* almacenamiento no disponible */ }
    document.documentElement.setAttribute('lang', currentLang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const isNavOpen = mainNav.classList.contains('is-open');
    navToggle.setAttribute('aria-label', t(isNavOpen ? 'aria.menu_close' : 'aria.menu_open'));

    updateTestimonialDotLabels();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ---------- Header: sombra al hacer scroll ---------- */
  const header = document.getElementById('siteHeader');
  const onScrollHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ---------- Menú móvil ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navToggleIcon = document.getElementById('navToggleIcon');

  const closeMobileNav = () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', t('aria.menu_open'));
    navToggleIcon.setAttribute('href', '#icon-menu');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', t(isOpen ? 'aria.menu_close' : 'aria.menu_open'));
    navToggleIcon.setAttribute('href', isOpen ? '#icon-close' : '#icon-menu');
  });

  mainNav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMobileNav();
  });

  /* ---------- Animaciones al hacer scroll (reveal) ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ---------- Nav activo según sección visible ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('is-active'));
            link.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Botón volver arriba ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener(
    'scroll',
    () => backToTop.classList.toggle('is-visible', window.scrollY > 560),
    { passive: true }
  );
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Lightbox de galería ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (imgEl, caption) => {
    lightboxImg.src = imgEl.dataset.full || imgEl.src;
    lightboxImg.alt = imgEl.alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('figcaption');
      openLightbox(img, caption ? caption.textContent : img.alt);
    });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

  /* ---------- Carrusel de opiniones ---------- */
  const track = document.getElementById('testimonialTrack');
  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  let activeIndex = 0;
  let autoplayTimer = null;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot';
    dot.dataset.index = String(i);
    dot.addEventListener('click', () => goToTestimonial(i, true));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.querySelectorAll('.testimonial-dot'));

  function updateTestimonialDotLabels() {
    dots.forEach((dot) => {
      dot.setAttribute('aria-label', `${t('testimonial.dot_label')} ${Number(dot.dataset.index) + 1}`);
    });
  }

  function goToTestimonial(index, userTriggered) {
    activeIndex = (index + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle('is-active', i === activeIndex));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeIndex));
    if (userTriggered) restartAutoplay();
  }

  function restartAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => goToTestimonial(activeIndex + 1), 6500);
  }

  prevBtn.addEventListener('click', () => goToTestimonial(activeIndex - 1, true));
  nextBtn.addEventListener('click', () => goToTestimonial(activeIndex + 1, true));

  goToTestimonial(0);
  restartAutoplay();

  /* ---------- Año automático en el footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Idioma inicial ---------- */
  applyLanguage(currentLang);
})();
