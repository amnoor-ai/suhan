document.addEventListener('DOMContentLoaded', function () {
  const elements = document.querySelectorAll('[data-animate="fade-up"]');

  elements.forEach((el) => {
    el.classList.add('opacity-0', 'translate-y-6');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0', 'translate-y-6');
          entry.target.classList.add('animate-fade-up');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  elements.forEach((el) => observer.observe(el));

  // Hype audio toggle
  const hypeButton = document.getElementById('hype-toggle');
  const hypeAudio = document.getElementById('hype-audio');

  if (hypeButton && hypeAudio) {
    let isPlaying = false;

    hypeButton.addEventListener('click', async () => {
      try {
        if (!isPlaying) {
          await hypeAudio.play();
          const label = hypeButton.querySelector('[data-label]');
          if (label) label.textContent = 'Pause Hype';
        } else {
          hypeAudio.pause();
          const label = hypeButton.querySelector('[data-label]');
          if (label) label.textContent = 'Play Hype';
        }
        isPlaying = !isPlaying;
      } catch (err) {
        console.error('Unable to toggle hype audio', err);
      }
    });
  }

  // Media lightbox
  const lightbox = document.getElementById('media-lightbox');
  const lightboxImg = document.getElementById('media-lightbox-image');
  const lightboxVideo = document.getElementById('media-lightbox-video');
  const lightboxCloseBtn = document.getElementById('media-lightbox-close');
  const lightboxBackdrop = document.querySelector('#media-lightbox [data-lightbox-close]');

  function openLightboxWithImage(src, alt) {
    if (!lightbox || !lightboxImg || !lightboxVideo) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxImg.classList.remove('hidden');
    lightboxVideo.classList.add('hidden');
    lightboxVideo.pause && lightboxVideo.pause();
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
  }

  function openLightboxWithVideo(src) {
    if (!lightbox || !lightboxImg || !lightboxVideo) return;
    lightboxVideo.src = src;
    lightboxVideo.currentTime = 0;
    lightboxVideo.muted = false;
    lightboxVideo.classList.remove('hidden');
    lightboxImg.classList.add('hidden');
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    lightboxVideo.play().catch(() => {});
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg || !lightboxVideo) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    lightboxVideo.pause && lightboxVideo.pause();
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeLightbox();
    });
  }

  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', () => {
      closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });

  const mediaThumbs = document.querySelectorAll('.media-card img, .media-card video');
  mediaThumbs.forEach((node) => {
    node.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const src = node.getAttribute('src');
      if (!src) return;
      if (node.tagName.toLowerCase() === 'img') {
        const alt = node.getAttribute('alt') || '';
        openLightboxWithImage(src, alt);
      } else {
        openLightboxWithVideo(src);
      }
    });
  });
});

