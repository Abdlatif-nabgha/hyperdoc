/* ==========================================================================
   HOME VIEWS — central profile card, featured projects, home video, contact
   Exposes window.HYPERDOC_HOME_VIEWS.
   ========================================================================== */
(function () {
  'use strict';

  const UI = window.HYPERDOC_UI;
  const CONFIG = window.HYPERDOC_CONFIG || {};
  const CONTENT = window.HYPERDOC_CONTENT || {};
  const esc = UI.escapeHtml;
  const icon = UI.icon;

  function vars(accent, rgb) {
    return '--accent:' + esc(accent || '#5b9cff') + ';--rgb:' + esc(rgb || '91,156,255');
  }

  /* ------------------------------------------------------ Central profile */
  function profileCard() {
    const profile = CONFIG.profile || {};
    const photo = profile.photo || '';
    const initials = profile.initials || 'AN';
    const cv = profile.cv || '#';
    const cvName = profile.cvFileName || 'CV.pdf';

    const photoHtml = photo
      ? '<img src="' + esc(photo) + '" alt="Portrait of ' + esc(profile.name) + '" width="112" height="112" loading="eager" decoding="async" fetchpriority="high">'
      : '';

    return (
      '<div class="profile-card__glow" aria-hidden="true"></div>' +
      '<div class="profile-card__status">' +
        '<span class="profile-card__status-dot" aria-hidden="true"></span>' +
        '<span>' + esc(profile.availability || '') + '</span>' +
      '</div>' +
      '<div class="profile-card__avatar" aria-label="Profile photo">' +
        '<span class="avatar__fallback" aria-hidden="true">' + esc(initials) + '</span>' +
        photoHtml +
        '<span class="avatar__ring" aria-hidden="true"></span>' +
      '</div>' +
      '<h2 class="profile-card__name" id="profile-name">' + esc(profile.name) + '</h2>' +
      '<p class="profile-card__title">' + esc(profile.title) + '</p>' +
      '<p class="profile-card__location">' +
        icon('map-pin', 'icon icon--xs') +
        '<span>' + esc(profile.school) + ' · ' + esc(profile.location) + '</span>' +
      '</p>' +
      '<a class="btn btn--cv" href="' + esc(cv) + '" download="' + esc(cvName) + '">' +
        icon('download', 'icon icon--sm') +
        '<span>Download CV</span>' +
      '</a>' +
      '<div class="profile-card__socials" aria-label="Contact and social links">' +
        '<a class="social-btn" href="' + esc(profile.github || '#') + '" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" title="GitHub">' +
          icon('github', 'icon icon--sm') +
        '</a>' +
        '<a class="social-btn" href="' + esc(profile.linkedin || '#') + '" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" title="LinkedIn">' +
          icon('linkedin', 'icon icon--sm') +
        '</a>' +
        '<a class="social-btn" href="mailto:' + esc(profile.email || '') + '" aria-label="Send an email to ' + esc(profile.email || '') + '" title="Email">' +
          icon('mail', 'icon icon--sm') +
        '</a>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------ Featured projects */
  function featuredProjects() {
    const projects = CONTENT.projects || [];
    const linksConfig = CONFIG.projectLinks || {};
    return projects.map(function (project) {
      const stack = project.stack || [];
      const visible = stack.slice(0, 6);
      const extra = stack.length - visible.length;
      const tags = visible.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('');
      const more = extra > 0 ? '<li class="tag-list__more">+' + extra + ' more</li>' : '';
      const links = linksConfig[project.id] || {};
      const repoLink = UI.isHttpUrl(links.repo)
        ? '<a class="feature-card__repo" href="' + esc(links.repo.trim()) + '" target="_blank" rel="noopener noreferrer" ' +
            'aria-label="Open ' + esc(project.name) + ' repository on GitHub (opens in a new tab)">' +
            icon('github', 'icon icon--sm') + '<span>Repository</span>' + icon('external-link', 'icon icon--xs') +
          '</a>'
        : '';

      return (
        '<article class="feature-card" style="' + vars(project.accent, project.rgb) + '">' +
          '<div class="feature-card__top">' +
            '<span class="feature-card__icon" aria-hidden="true">' + icon(project.icon, 'icon icon--md') + '</span>' +
            '<span class="feature-card__kicker">' + esc(project.kicker || (project.id === 'banking' ? 'Distributed systems · AI' : 'Full-stack · Cloud')) + '</span>' +
          '</div>' +
          '<h3>' + esc(project.name) + '</h3>' +
          '<p class="feature-card__desc">' + esc(project.tagline) + '</p>' +
          '<ul class="tag-list tag-list--compact feature-card__tags">' + tags + more + '</ul>' +
          '<div class="feature-card__actions">' +
            '<button class="feature-card__link" type="button" data-open-branch="projects" data-project="' + esc(project.id) + '" ' +
              'aria-label="Open ' + esc(project.name) + ' details in the Personal Projects branch">' +
              '<span>Explore project</span>' +
              icon('arrow-up-right', 'icon icon--sm') +
            '</button>' +
            repoLink +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------ Hyperdoc video (home) */
  function homeVideo() {
    const videos = CONFIG.videos || [];
    const video = videos.find(function (item) { return item.id === 'hyperdoc'; }) || videos[2];
    if (!video) {
      return '<p class="fine-note">Add the Hyperdoc Presentation video in js/config.js.</p>';
    }
    return (
      UI.renderVideoFrame(video) +
      '<p class="video-caption">' +
        icon('video', 'icon icon--xs') +
        '<span>' + esc(video.title) + ' · ' + esc(video.duration) + '</span>' +
      '</p>'
    );
  }

  /* -------------------------------------------------------------- Contact */
  function contactCard() {
    const profile = CONFIG.profile || {};
    const methods = [
      { icon: 'mail', label: 'Email', value: profile.email, href: 'mailto:' + (profile.email || ''), external: false },
      { icon: 'github', label: 'GitHub', value: UI.prettyUrl(profile.github), href: profile.github, external: true },
      { icon: 'linkedin', label: 'LinkedIn', value: UI.prettyUrl(profile.linkedin), href: profile.linkedin, external: true },
      { icon: 'phone', label: 'Phone', value: profile.phone, href: 'tel:' + String(profile.phone || '').replace(/[^\d+]/g, ''), external: false },
      { icon: 'map-pin', label: 'Location', value: profile.locationFull, href: '', external: false }
    ];
    if (profile.portfolio) {
      methods.push({ icon: 'globe', label: 'Portfolio', value: UI.prettyUrl(profile.portfolio), href: profile.portfolio, external: true });
    }

    const list = methods.map(function (method) {
      const inner =
        '<span class="contact-item__icon" aria-hidden="true">' + icon(method.icon, 'icon icon--sm') + '</span>' +
        '<span class="contact-item__text">' +
          '<span class="contact-item__label">' + esc(method.label) + '</span>' +
          '<span class="contact-item__value">' + esc(method.value) + '</span>' +
        '</span>' +
        (method.external ? '<span class="contact-item__arrow" aria-hidden="true">' + icon('arrow-up-right', 'icon icon--xs') + '</span>' : '');

      if (method.href) {
        const externalAttrs = method.external ? ' target="_blank" rel="noopener noreferrer"' : '';
        const aria = method.external ? ' aria-label="' + esc(method.label + ': ' + method.value + ' (opens in a new tab)') + '"' : '';
        return '<li><a class="contact-item" href="' + esc(method.href) + '"' + externalAttrs + aria + '>' + inner + '</a></li>';
      }
      return '<li><div class="contact-item contact-item--static">' + inner + '</div></li>';
    }).join('');

    return (
      '<div class="contact-card">' +
        '<div class="contact-card__intro">' +
          '<p class="eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>Contact</p>' +
          '<h2 class="section-title section-title--sm" id="contact-title">Let\'s build something reliable.</h2>' +
          '<p class="contact-card__text">' +
            'I am open to a PFE 2027 internship and to conversations about Java backend engineering, AI integration for enterprise business processes, and full-stack development with Angular.' +
          '</p>' +
          '<div class="contact-card__actions">' +
            '<a class="btn btn--primary" href="mailto:' + esc(profile.email || '') + '">' +
              icon('send', 'icon icon--sm') + '<span>Email me</span>' +
            '</a>' +
            '<a class="btn btn--ghost" href="' + esc(profile.cv || '#') + '" download="' + esc(profile.cvFileName || 'CV.pdf') + '">' +
              icon('download', 'icon icon--sm') + '<span>Download CV</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
        '<ul class="contact-list" aria-label="Contact information">' + list + '</ul>' +
      '</div>'
    );
  }

  window.HYPERDOC_HOME_VIEWS = {
    profileCard: profileCard,
    featuredProjects: featuredProjects,
    homeVideo: homeVideo,
    contactCard: contactCard
  };
})();
