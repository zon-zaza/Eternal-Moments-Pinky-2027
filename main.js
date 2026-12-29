(() => {
  const config = window.GREETING_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const setText = (selector, value) => { const el = $(selector); if (el && value != null) el.textContent = value; };

  setText('#recipientName', config.recipientName);
  setText('#introText', config.introText);
  setText('#introBody', config.introBody);
  setText('#letterHeading', config.letterHeading);
  setText('#signoff', config.signoff);
  setText('#senderName', config.senderName);
  setText('#footerText', config.footerText);

  const letterBody = $('#letterBody');
  (config.letter || []).forEach((paragraph, index) => {
    const p = document.createElement('p'); p.className = 'typed-paragraph'; p.textContent = paragraph;
    p.style.setProperty('--delay', `${index * 180}ms`); letterBody.appendChild(p);
  });

  const timelineList = $('#timelineList');
  (config.timeline || []).forEach((item, index) => {
    const article = document.createElement('article'); article.className = 'timeline-item reveal';
    const media = document.createElement('div'); media.className = 'timeline-media';
    const img = document.createElement('img'); img.src = item.image || ''; img.alt = item.imageLabel || item.title; img.loading = 'lazy';
    img.onerror = () => { media.classList.add('is-placeholder'); img.remove(); const mark = document.createElement('span'); mark.className = 'placeholder-icon'; mark.textContent = '♡'; const label = document.createElement('span'); label.textContent = item.imageLabel || 'Add your photo here'; media.prepend(mark, label); };
    media.appendChild(img);
    if (item.extraImage) {
      const extra = document.createElement('div'); extra.className = 'timeline-extra-media';
      const extraImg = document.createElement('img'); extraImg.src = item.extraImage; extraImg.alt = item.extraLabel || 'Additional memory'; extraImg.loading = 'lazy';
      extraImg.onerror = () => { extra.classList.add('is-placeholder'); extra.textContent = item.extraLabel || 'Add your extra photo here'; };
      extra.appendChild(extraImg); media.appendChild(extra);
    }
    const copy = document.createElement('div'); copy.className = 'timeline-copy';
    copy.innerHTML = `<span class="timeline-date"></span><h3></h3><p class="timeline-subtitle"></p><p class="timeline-description"></p><p class="timeline-note"></p>`;
    copy.querySelector('.timeline-date').textContent = item.date;
    copy.querySelector('h3').textContent = item.title;
    copy.querySelector('.timeline-subtitle').textContent = item.subtitle || '';
    copy.querySelector('.timeline-description').textContent = item.description || '';
    copy.querySelector('.timeline-note').textContent = item.note || '';
    article.append(media, copy); timelineList.appendChild(article);
  });

  const galleryGrid = $('#galleryGrid');
  (config.gallery || []).forEach((item, index) => {
    const figure = document.createElement('figure'); figure.className = `gallery-card reveal gallery-card-${index + 1}`; figure.style.setProperty('--gallery-index', index + 1);
    const button = document.createElement('button'); button.className = 'gallery-open'; button.type = 'button'; button.setAttribute('aria-label', `Open ${item.caption || 'memory'}`);
    const img = document.createElement('img'); img.src = item.image; img.alt = item.caption || `Memory ${index + 1}`; img.loading = 'lazy';
    const fallback = document.createElement('span'); fallback.className = 'gallery-placeholder'; fallback.textContent = item.placeholder || 'Add your photo';
    img.onerror = () => { img.hidden = true; button.classList.add('is-placeholder'); button.appendChild(fallback); };
    button.appendChild(img);
    const caption = document.createElement('figcaption'); caption.textContent = item.caption || '';
    button.addEventListener('click', () => { if (!img.hidden && img.naturalWidth) openLightbox(img.src, caption.textContent); });
    figure.append(button, caption); galleryGrid.appendChild(figure);
  });

  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  // Gentle reveal and letter typing animation.
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  const letterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('typed-in'); letterObserver.unobserve(entry.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll('.typed-paragraph').forEach(el => letterObserver.observe(el));

  $('#beginButton')?.addEventListener('click', () => $('#intro').scrollIntoView({ behavior: 'smooth' }));
  $('#musicToggle')?.addEventListener('click', () => $('#music').scrollIntoView({ behavior: 'smooth' }));
  $('#surpriseButton')?.addEventListener('click', () => {
    const message = $('#secretMessage'); message.textContent = config.secretMessage || 'Wishing you a lovely year. ♡'; message.hidden = false;
    message.classList.add('show'); $('#surpriseButton').textContent = 'A wish, just for you ♡'; $('#surpriseButton').disabled = true;
  });

  // Two independent music choices; playing one pauses the other.
  const music = config.music || {};
  const zon = music.zon || {}; const pinky = music.pinky || {};
  setText('#zonSongTitle', zon.title || 'Zon’s favourite song'); setText('#zonArtist', zon.artist || 'Artist name');
  setText('#pinkySongTitle', pinky.title || 'Pinky’s favourite song'); setText('#pinkyArtist', pinky.artist || 'Artist name');
  const zonAudio = $('#zonAudio'); const pinkyAudio = $('#pinkyAudio');
  zonAudio.src = zon.file || ''; pinkyAudio.src = pinky.file || '';
  document.querySelectorAll('.play-button').forEach(button => button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.audio);
    const other = target === zonAudio ? pinkyAudio : zonAudio;
    if (!target.src) { button.textContent = 'Add your audio file first'; return; }
    if (!target.paused) { target.pause(); button.textContent = target === zonAudio ? '▶ Play Zon’s choice' : '▶ Play Pinky’s choice'; return; }
    other.pause(); document.querySelectorAll('.play-button').forEach(b => { b.textContent = b.dataset.audio === 'zonAudio' ? '▶ Play Zon’s choice' : '▶ Play Pinky’s choice'; });
    try { await target.play(); button.textContent = 'Ⅱ Pause'; } catch { button.textContent = 'Tap to retry'; }
    target.onended = () => { button.textContent = target === zonAudio ? '▶ Play Zon’s choice' : '▶ Play Pinky’s choice'; };
  }));

  const lightbox = $('#lightbox');
  function openLightbox(src, caption) {
    const image = $('#lightboxImage');
    image.src = src;
    image.alt = caption || 'A captured memory';
    $('#lightboxCaption').textContent = caption;
    lightbox.showModal();
  }
  $('#lightboxClose').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

  // Small floating hearts / sparkles and scroll parallax.
  const layer = $('#sparkleLayer');
  const symbols = ['♡', '✧', '✿', '⋆', '♥'];
  for (let i = 0; i < 22; i++) { const s = document.createElement('span'); s.className = 'sparkle'; s.textContent = symbols[i % symbols.length]; s.style.left = `${(i * 47 + 9) % 100}%`; s.style.top = `${(i * 71 + 4) % 100}%`; s.style.animationDelay = `${(i % 7) * -1.3}s`; s.style.fontSize = `${10 + (i % 4) * 4}px`; layer.appendChild(s); }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { document.querySelectorAll('[data-parallax]').forEach(el => { const r = el.getBoundingClientRect(); el.style.transform = `translate3d(0, ${Math.max(-24, Math.min(24, (window.innerHeight / 2 - r.top) * Number(el.dataset.parallax)))}px, 0)`; }); ticking = false; });
  }, { passive: true });
})();



/* ==========================================
   3D ENVELOPE → EXISTING PERSONAL LETTER
========================================== */

(() => {
  const envelope = document.getElementById("envelope");
  const envelopeButton = document.getElementById("envelopeButton");
  const envelopeInstruction = document.getElementById("envelopeInstruction");
  const letterSection = document.getElementById("letter");

  if (!envelope || !envelopeButton || !letterSection) return;

  let isOpening = false;
  let isOpened = false;

  // Hide the existing letter until the envelope is opened.
  letterSection.hidden = true;
  letterSection.setAttribute("aria-hidden", "true");

  function openEnvelope() {
    if (isOpening || isOpened) return;

    isOpening = true;

    envelope.classList.add("is-open", "is-opening");

    envelopeButton.disabled = true;
    envelopeButton.textContent = "Opening your letter... ♡";

    envelopeInstruction.textContent =
      "A little surprise is waiting for you ♡";

    // Wait for the 3D envelope animation.
    setTimeout(() => {

      // Reveal the ORIGINAL Personal Letter.
      letterSection.hidden = false;
      letterSection.removeAttribute("aria-hidden");

      // Allow the existing reveal and typing observers to work.
      letterSection.classList.add("letter-unlocked");

      isOpened = true;
      isOpening = false;

      envelope.classList.remove("is-opening");
      envelope.classList.add("letter-delivered");

      envelopeButton.disabled = false;
      envelopeButton.textContent = "Your letter is open ♡";

      envelopeInstruction.textContent =
        "A little letter, written just for you ♡";

      // Navigate to the original letter section.
      letterSection.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

    }, 1550);
  }

  // Click the envelope itself.
  envelope.addEventListener("click", openEnvelope);

  // Click the open button.
  envelopeButton.addEventListener("click", openEnvelope);

})();



/* =====================================
   PINKY PROFILE TRANSITION
===================================== */

const profileEntry = document.getElementById("profileEntry");

if (profileEntry) {

    profileEntry.addEventListener("click", function (event) {

        // Respect reduced motion preferences
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) return;

        event.preventDefault();

        const destination = this.href;

        // Start image animation
        this.classList.add("is-opening");

        // Fade entire page
        setTimeout(() => {
            document.body.classList.add("profile-transition");
        }, 300);

        // Navigate
        setTimeout(() => {
            window.location.href = destination;
        }, 1100);

    });

}
