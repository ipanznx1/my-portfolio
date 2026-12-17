const artworkSelector = '.design-gallery figure img, .social-design-gallery figure img, .uiux-project-gallery figure img, .photo-category-grid figure img, .project-detail-gallery figure img';
const artworkImages = document.querySelectorAll(artworkSelector);
const skeletonImages = document.querySelectorAll('.artwork-skeleton img');

skeletonImages.forEach((image) => {
  const container = image.closest('.artwork-skeleton');
  container.setAttribute('aria-busy', 'true');
  const markLoaded = () => {
    container.classList.add('is-loaded');
    container.setAttribute('aria-busy', 'false');
  };
  image.addEventListener('load', markLoaded, { once: true });
  image.addEventListener('error', markLoaded, { once: true });
  if (image.complete) markLoaded();
});

if (artworkImages.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'artwork-lightbox';
  dialog.setAttribute('aria-label', 'Artwork preview');
  dialog.innerHTML = `
    <button class="artwork-lightbox-close" type="button" aria-label="Close artwork preview">×</button>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>`;
  document.body.appendChild(dialog);

  const previewImage = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const closeButton = dialog.querySelector('.artwork-lightbox-close');
  let activeImage;
  let pageScrollPosition = { x: 0, y: 0 };

  const openPreview = (image) => {
    activeImage = image;
    pageScrollPosition = { x: window.scrollX, y: window.scrollY };
    previewImage.src = image.currentSrc || image.src;
    previewImage.alt = image.alt;
    caption.textContent = image.closest('figure').querySelector('figcaption')?.innerText || image.alt;
    dialog.showModal();
    closeButton.focus({ preventScroll: true });
    window.scrollTo(pageScrollPosition.x, pageScrollPosition.y);
  };

  artworkImages.forEach((image) => {
    image.classList.add('artwork-lightbox-trigger');
    image.setAttribute('role', 'button');
    image.setAttribute('tabindex', '0');
    image.setAttribute('aria-label', `View full-size image: ${image.alt}`);
    image.addEventListener('click', () => openPreview(image));
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPreview(image);
      }
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    previewImage.removeAttribute('src');
    activeImage?.focus({ preventScroll: true });
    window.scrollTo(pageScrollPosition.x, pageScrollPosition.y);
  });
}
