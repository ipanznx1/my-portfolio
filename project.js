const projectData = {
  coolblog: {
    title: 'Coolblog x Lawak Kampus',
    subtitle: 'Mobile Application Interface Design & Advertising',
    projectType: 'Final Year Project (FYP) · Individual',
    status: 'Academic concept · Interactive app prototype',
    role: 'Conducted research, designed the app UI/UX in Figma, and created the graphic assets.',
    outcome: 'The interactive app prototype is the primary focus; campaign and merchandise graphics are supporting work. This is an FYP concept and is not an official collaboration with Coolblog or Lawak Kampus.',
    description: 'An academic concept exploring a proposed Coolblog mobile app and its supporting advertising campaign.',
    sections: [
      { title: 'Major Item', subtitle: 'App Interface', images: [{ src: 'assets/FINAL YEAR PROJECT/COOL BLOG/INFORMATION.jpg', alt: 'Coolblog x Lawak Kampus FYP overview board', featured: true }], qr: 'assets/final-year-project/project-02.png', link: 'https://xd.adobe.com/view/8946a6a2-3d38-4a79-8de0-7e816d507c11-dc15/?fullscreen&hints=off', linkText: 'App' },
      { title: 'Minor Item', subtitle: 'Motion Graphic', video: 'assets/FINAL YEAR PROJECT/COOL BLOG/MOTION GRAPHIC FINAL.mp4', note: 'Academic FYP concept only · Not an official collaboration with Coolblog or Lawak Kampus.' },
      { title: 'Minor Item', subtitle: 'Advertisement', images: [
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/ADVERTISEMENT-01.png', alt: 'Coolblog coming soon advertisement' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/ADVERTISEMENT-05.png', alt: 'Coolblog x Lawak Kampus collaboration advertisement concept' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/ADVERTISEMENT-06.png', alt: 'Coolblog app advertisement concept' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/poster app terbaru-01.png', alt: 'Coolblog app download advertisement' }
      ] },
      { title: 'Minor Item', subtitle: 'Cup Seal', images: [
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/CUP HOLDER-01.jpg', alt: 'Coolblog cup holder character artwork' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/ADVERTISEMENT oooo-05.jpg', alt: 'Coolblog cup seal character artwork' }
      ] },
      { title: 'Minor Item', subtitle: 'Car Sticker', images: [
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/2 CAR STICKER terbaru-01.png', alt: 'Coolblog car sticker 1' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/2 CAR STICKER terbaru-02.png', alt: 'Coolblog car sticker 2' }
      ] },
      { title: 'Minor Item', subtitle: 'Drawstring Bag · Cup Packaging · Shirt', images: [
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/1.png', alt: 'Coolblog drawstring bag design 1' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/2.png', alt: 'Coolblog drawstring bag design 2' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/MOCKUP PACKAGING EXAMPLE.png', alt: 'Coolblog packaging mockup' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/mockup baju putih 1.png', alt: 'Coolblog shirt mockup 1' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/mockup baju putih.png', alt: 'Coolblog shirt mockup 2' }
      ] },
      { title: 'Minor Item', subtitle: 'Lanyard & Keychain', images: [
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/LANYARD MOCKUP 1.png', alt: 'Coolblog lanyard mockup 1' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/LANYARD MOCKUP 2.png', alt: 'Coolblog lanyard mockup 2' },
        ...Array.from({ length: 10 }, (_, index) => {
          const number = String(index + 1).padStart(2, '0');
          return { src: `assets/FINAL YEAR PROJECT/COOL BLOG/keychain-${number}.png`, alt: `Coolblog keychain ${number}` };
        })
      ] },
      { title: 'Minor Item', subtitle: 'Menu & Wall Ads', images: [
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/Asset 11.png', alt: 'Coolblog menu design' },
        { src: 'assets/FINAL YEAR PROJECT/COOL BLOG/wall ads MOCKUP.png', alt: 'Coolblog wall advertisement mockup' }
      ] }
    ]
  },
  meowtrack: {
    title: 'MEOWTRACK',
    subtitle: 'Design Of An Augmented Reality Mobile App For Cat Owners',
    projectType: 'Final Year Project (FYP) · Individual',
    status: 'Concept design · Functional app',
    role: 'Conducted research, designed the app UI/UX in Figma, created the graphic assets and AR prototype, and developed the Android app in Android Studio with AI assistance.',
    outcome: 'The functional app is the primary focus, supported by the AR experience and visual assets. Copyright for the MEOWTRACK artwork has been registered with MyIPO and approved; I am the lead creator.',
    description: 'MEOWTRACK is a mobile app concept for cat owners, built as a functional app with digital health records and smart GPS tracking. Its Augmented Reality (AR) feature provides an interactive 3D educational platform for visualizing feline anatomy and understanding sickness symptoms.',
    sections: [
      { title: 'Major Item', subtitle: 'App Logo & Name', images: [
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Official Logo Fix.jpg', alt: 'MEOWTRACK app logo and name', featured: true }
      ] },
      { title: 'Major Item', subtitle: 'App Icon', images: [
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/ICON APP-08.jpg', alt: 'Meowtrack app icon collection', featured: true }
      ], qr: 'assets/final-year-project/project-23.jpg', link: 'https://github.com/ipanznx1/Meowtrack-App/releases/tag/v1.1.0', linkText: 'App (APK file)' },
      { title: 'Character', images: [
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 141.png', alt: 'Meowtrack character pointing' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 61.png', alt: 'Meowtrack lost cat character' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 111.png', alt: 'Meowtrack notification character' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 81.png', alt: 'Meowtrack search character' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 131.png', alt: 'Meowtrack positive feedback character' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 91.png', alt: 'Meowtrack character illustration' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 101.png', alt: 'Meowtrack health character' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 151.png', alt: 'Meowtrack documentation character' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/CHARACTER/Asset 121.png', alt: 'Meowtrack preferences character' }
      ] },
      { title: 'Augmented Reality (AR)', qr: 'assets/final-year-project/project-33.jpg', link: 'https://github.com/ipanznx1/Meowtrack-AR-Game/releases/tag/v1.1.0', linkText: 'App (APK file)' },
      { title: 'Tutorial', subtitle: 'MEOWTRACK APP TUTORIAL', youtubeId: 'y6zrUxHMFSs' },
      { title: 'Tutorial', subtitle: 'TUTORIAL FOR AR MEOWTRACK', video: 'assets/FINAL YEAR PROJECT/MEOWTRACK/AR TUTORIAL.mp4' },
      { title: 'Minor Item', subtitle: 'Poster Teaser, Follow - Up, Launching', images: [
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/POSTER TFL 1.jpg', alt: 'Meowtrack teaser poster' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/POSTER TFL 2.jpg', alt: 'Meowtrack follow-up poster' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/POSTER TFL 3.jpg', alt: 'Meowtrack launch poster' }
      ] },
      { title: 'Minor Item', subtitle: 'Poster Series', images: [
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/POSTER SERIES OFFICIAL 1.png', alt: 'Meowtrack poster series 1' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/POSTER SERIES OFFICIAL 2.png', alt: 'Meowtrack poster series 2' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/POSTER SERIES OFFICIAL 3.png', alt: 'Meowtrack poster series 3' }
      ] },
      { title: 'Minor Item', subtitle: 'Bunting & Mockups', images: [
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Bunting.png', alt: 'Meowtrack bunting' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 6_page-0001.jpg', alt: 'Meowtrack poster mockup' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 8_page-0001.jpg', alt: 'Meowtrack promotional mockup' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 2_page-0001.jpg', alt: 'Meowtrack poster display mockup' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 7_page-0001.jpg', alt: 'Meowtrack landing page mockup' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 5_page-0001.jpg', alt: 'Meowtrack pet carrier mockup' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 4_page-0001.jpg', alt: 'Meowtrack pet first aid kit mockup' },
        { src: 'assets/FINAL YEAR PROJECT/MEOWTRACK/Mockup 3_page-0001.jpg', alt: 'Meowtrack cat grooming packaging mockup' }
      ] }
    ]
  }
};

const projectKey = new URLSearchParams(window.location.search).get('project') || 'coolblog';
const project = projectData[projectKey];
const content = document.querySelector('#project-content');

if (!project) {
  content.innerHTML = '<div class="section-title"><p>Latest Project</p><h1>Project not found</h1></div><a class="back-link" href="projects.html">Return to My Project</a>';
} else {
  document.title = `${project.title} — Irfan Kasfi Portfolio`;
  const sectionLinks = project.sections.map((section, index) => {
    const label = section.subtitle || section.title;
    const slug = `project-section-${index + 1}`;
    return `<a href="#${slug}">${String(index + 1).padStart(2, '0')} ${label}</a>`;
  }).join('');

  const sections = project.sections.map((section, index) => {
    const slug = `project-section-${index + 1}`;
    const images = (section.images || []).map((image) => `<figure class="artwork-skeleton${image.featured ? ' project-detail-featured' : ''}"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"></figure>`).join('');
    const video = section.video ? `<div class="project-detail-video"><video controls preload="metadata" playsinline aria-label="${project.title} ${section.subtitle || 'video'}" src="${section.video}">Your browser does not support video playback.</video>${section.note ? `<p class="work-context">${section.note}</p>` : ''}</div>` : '';
    const youtube = section.youtubeId ? `<div class="project-youtube"><a class="video-poster" href="https://youtu.be/${section.youtubeId}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${section.subtitle || project.title} on YouTube"><img src="https://i.ytimg.com/vi/${section.youtubeId}/hqdefault.jpg" alt="${section.subtitle || project.title} YouTube thumbnail" loading="lazy" decoding="async"><span class="video-play" aria-hidden="true">▶</span></a><a class="project-link" href="https://youtu.be/${section.youtubeId}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>` : '';
    const qr = section.qr ? `<div class="project-qr"><h3>Scan here !!!</h3>${section.subtitle ? `<p>${section.subtitle}</p>` : ''}<img src="${section.qr}" alt="${project.title} app QR code"><a href="${section.link}" target="_blank" rel="noopener noreferrer">${section.linkText} ↗</a></div>` : '';
    const link = section.link && !section.qr ? `<a class="project-link" href="${section.link}" target="_blank" rel="noopener noreferrer">${section.linkText} ↗</a>` : '';
    const gallery = section.images?.length ? `<div class="project-detail-gallery">${images}</div>` : '';
    const typeClass = section.subtitle ? ` project-detail-group--${section.subtitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}` : '';
    return `<section class="project-detail-group${typeClass}" id="${slug}"><div class="project-detail-heading"><span>${String(index + 1).padStart(2, '0')}</span><div><p>${section.title}</p><h2>${section.subtitle || section.title}</h2></div></div>${gallery}${youtube}${video}${qr}${link}</section>`;
  }).join('');
  const projectFacts = [
    ['Project type', project.projectType],
    ['Status', project.status],
    ['My role', project.role],
    ['Outcome', project.outcome]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  content.innerHTML = `<header class="project-detail-header"><p class="project-kicker">Final Year Project</p><h1>${project.title}</h1><h2>${project.subtitle}</h2><p class="project-description">${project.description}</p><dl class="project-facts">${projectFacts}</dl></header><nav class="project-section-nav" aria-label="Project sections"><span>Explore project</span><div>${sectionLinks}</div></nav>${sections}`;
}
