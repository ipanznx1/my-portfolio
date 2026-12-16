const photoGrid = document.querySelector('.photo-page-block .photo-grid');

if (photoGrid) {
  const block = photoGrid.closest('.photo-page-block');
  const makeFigure = (src, alt) => {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = src;
    image.alt = alt;
    image.loading = 'lazy';
    figure.appendChild(image);
    return figure;
  };
  const buildGroup = (title, items, className, note) => {
    const section = document.createElement('section');
    section.className = `photo-category ${className}`;
    section.innerHTML = `${title ? `<h3>${title}</h3>` : ''}${note ? `<p class="work-context">${note}</p>` : ''}<div class="photo-category-grid"></div>`;
    const grid = section.querySelector('.photo-category-grid');
    items.forEach((figure) => grid.appendChild(figure));
    return section;
  };

  const productFigures = [
    makeFigure('assets/Photography/FASHION WATCH (8RW)_MUHAMMAD NOR IRFAN.jpg', 'Fashion watch photography'),
    makeFigure('assets/Photography/FOOD DONUT (8RW)_MUHAMMAD NOR IRFAN.jpg', 'Food photography'),
    makeFigure('assets/Photography/PRODUCT PERFUME (8RW)_MUHAMMAD NOR IRFAN.jpg', 'Product perfume photography')
  ];
  const eventFigures = [
    makeFigure('assets/Photography event/photo 1.JPG', 'Event photography 1'),
    makeFigure('assets/Photography event/photo 2.JPG', 'Event photography 2'),
    makeFigure('assets/Photography event/photo 3.JPG', 'Event photography 3'),
    makeFigure('assets/Photography event/PHOTO 4.JPG', 'Event photography 4'),
    makeFigure('assets/Photography event/PHOTO 5.JPG', 'Event photography 5')
  ];
  const architectureFigures = [
    makeFigure('assets/Photography/ARCHITECTURE PHOTOGRAPHY_MUHAMMAD NOR IRFAN BIN KASFI.jpg', 'Architecture photography')
  ];

  block.innerHTML = '<h2>Photography</h2>';
  block.appendChild(buildGroup('Product Photography', productFigures, 'photo-product', 'Academic assignments · Photography and editing by me.'));
  block.appendChild(buildGroup('Event photography', eventFigures, 'photo-event', 'Official school client assignment · Photography and editing by me.'));
  block.appendChild(buildGroup('Architecture photography', architectureFigures, 'photo-architecture', 'Academic assignment · Photography and editing by me.'));
  [...document.querySelectorAll('.photo-page-block')].slice(1).forEach((section) => section.remove());

  const videoIds = [
    '_1GiLaHilK4', '3A6LRQIsbA4', 'Ru69tcUFxRY', '2bsSouRyi3A',
    '7r4_aGvWuy0', 'kZ-WYtNGORc', 'seIq4deLskc'
  ];
  const videoProjects = videoIds.map((id) => ({
    id,
    context: id === '_1GiLaHilK4'
      ? 'University assignment.'
      : 'Official school assignment · Camera and editing by me.'
  }));
  const videoSection = document.createElement('section');
  videoSection.className = 'videography-section';
  videoSection.innerHTML = `
    <h2>Videography (Montage/Advertising)</h2>
    <h3 class="video-subheading">YouTube</h3>
    <p class="work-context">Project source and contribution are shown under each video.</p>
    <div class="video-grid">
      ${videoProjects.map(({ id, context }) => `<article class="video-card" data-video-id="${id}">
        <button class="video-poster" type="button" aria-label="Play videography video">
          <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="YouTube videography thumbnail">
          <span class="video-play" aria-hidden="true">▶</span>
        </button>
        <a class="video-youtube-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
        <p class="work-context">${context}</p>
      </article>`).join('')}
    </div>
    <h3 class="video-subheading">Original video</h3>
    <div class="video-grid wix-video-grid">
      <article class="video-project-card"><iframe src="https://www.youtube-nocookie.com/embed/UoV_iWY_c3Y?rel=0&amp;modestbranding=1" title="University campaign video assignment" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="video-youtube-link" href="https://youtu.be/UoV_iWY_c3Y" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a><p class="work-context">Individual academic assignment · Camera and editing by me.</p></article>
      <article class="video-project-card"><iframe src="https://www.youtube-nocookie.com/embed/9zxWZ3X6RAs?rel=0&amp;modestbranding=1" title="Group academic video assignment" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="video-youtube-link" href="https://youtu.be/9zxWZ3X6RAs" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a><p class="work-context">Group academic assignment · My main contribution was editing.</p></article>
      <article class="video-project-card"><video controls preload="metadata" src="assets/TVC/Intro Logo Yujo version 2.mp4"></video><p class="work-context">Individual academic assignment prepared for client submission · Edited by me; not a client commission.</p></article>
      <article class="video-project-card"><iframe src="https://www.youtube-nocookie.com/embed/oBA6vGcPmKE?rel=0&amp;modestbranding=1" title="Group montage and broadcast assignment" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="video-youtube-link" href="https://youtu.be/oBA6vGcPmKE" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a><p class="work-context">Group academic assignment · My main contribution was editing.</p></article>
    </div>`;

  videoSection.querySelectorAll('.video-poster').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.video-card');
      const id = card.dataset.videoId;
      card.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1" title="Videography project ${id}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="video-youtube-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>`;
    });
  });
  block.appendChild(videoSection);
}
