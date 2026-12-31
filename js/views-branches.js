/* ==========================================================================
   BRANCH VIEWS — HTML renderers for the 10 information panels.
   Exposes window.HYPERDOC_BRANCH_VIEWS.render(key).
   ========================================================================== */
(function () {
  'use strict';

  const UI = window.HYPERDOC_UI;
  const CONFIG = window.HYPERDOC_CONFIG || {};
  const CONTENT = window.HYPERDOC_CONTENT || {};
  const esc = UI.escapeHtml;
  const icon = UI.icon;
  const tagList = UI.tagList;
  const bulletList = UI.bulletList;
  const checkList = UI.checkList;

  function pad2(value) {
    return String(value).padStart(2, '0');
  }

  function vars(accent, rgb) {
    return '--accent:' + esc(accent || '#5b9cff') + ';--rgb:' + esc(rgb || '91,156,255');
  }

  /* -------------------------------------------------------------- About Me */
  function renderAbout() {
    const about = CONTENT.about || {};
    const paragraphs = about.paragraphs || [];
    const interests = (about.interests || []).map(function (item) {
      return (
        '<article class="interest-card" style="' + vars(item.accent, item.rgb) + '">' +
          '<span class="interest-card__icon" aria-hidden="true">' + icon(item.icon, 'icon icon--sm') + '</span>' +
          '<div>' +
            '<h4>' + esc(item.title) + '</h4>' +
            '<p>' + esc(item.description) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--about">' +
        '<p class="lead">' + esc(paragraphs[0]) + '</p>' +
        '<p class="lead lead--soft">' + esc(paragraphs[1]) + '</p>' +
        '<div class="callout callout--accent">' +
          '<span class="callout__icon" aria-hidden="true">' + icon('target', 'icon icon--sm') + '</span>' +
          '<div><span class="callout__label">Current objective</span><p>' + esc(about.objective) + '</p></div>' +
        '</div>' +
        '<h3 class="subheading"><span class="subheading__index">01</span>Interests</h3>' +
        '<div class="interest-grid">' + interests + '</div>' +
      '</div>'
    );
  }

  /* -------------------------------------------------------------- Education */
  function renderEducation() {
    const education = CONTENT.education || [];
    const items = education.map(function (edu, index) {
      return (
        '<article class="timeline-item" style="--i:' + index + '">' +
          '<span class="timeline-item__dot" aria-hidden="true">' + icon('graduation-cap', 'icon icon--xs') + '</span>' +
          '<div class="surface-card edu-card">' +
            '<div class="edu-card__top">' +
              '<span class="pill ' + (edu.current ? 'pill--accent' : 'pill--muted') + '">' + esc(edu.status) + '</span>' +
              '<span class="meta-item">' + icon('calendar', 'icon icon--xs') + esc(edu.period) + '</span>' +
            '</div>' +
            '<h3>' + esc(edu.school) + '</h3>' +
            '<p class="edu-card__degree">' + esc(edu.degree) + '</p>' +
            '<p class="meta-item meta-item--muted">' + icon('map-pin', 'icon icon--xs') + esc(edu.location) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--education">' +
        '<p class="lead lead--soft">My academic path combines a strong foundation in mathematics, computer science and physics with specialised engineering studies in software engineering and distributed systems.</p>' +
        '<div class="timeline">' + items + '</div>' +
      '</div>'
    );
  }

  /* ----------------------------------------------------------------- Skills */
  function renderSkills() {
    const skills = CONTENT.skills || [];
    const groups = skills.map(function (group) {
      return (
        '<article class="skill-card" style="' + vars(group.accent, group.rgb) + '">' +
          '<header class="skill-card__head">' +
            '<span class="mini-icon" aria-hidden="true">' + icon(group.icon, 'icon icon--sm') + '</span>' +
            '<h3>' + esc(group.title) + '</h3>' +
          '</header>' +
          tagList(group.items, 'tag-list--wrap') +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--skills">' +
        '<p class="lead lead--soft">' + esc(CONTENT.skillsIntro || 'Technologies and practices grouped by area — no arbitrary ratings, just the tools I work with.') + '</p>' +
        '<div class="skill-grid">' + groups + '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------- Experience */
  function renderExperience() {
    const experience = CONTENT.experience || [];
    const items = experience.map(function (job, index) {
      return (
        '<article class="timeline-item" style="--i:' + index + '">' +
          '<span class="timeline-item__dot" aria-hidden="true">' + icon('briefcase', 'icon icon--xs') + '</span>' +
          '<div class="surface-card exp-card">' +
            '<header class="exp-card__head">' +
              '<div>' +
                '<h3>' + esc(job.company) + '</h3>' +
                '<p class="exp-card__role">' + esc(job.role) + '</p>' +
              '</div>' +
              '<span class="exp-card__period">' + esc(job.period) + '</span>' +
            '</header>' +
            '<p class="meta-item meta-item--muted">' + icon('map-pin', 'icon icon--xs') + esc(job.location) + '</p>' +
            '<p class="exp-card__summary">' + esc(job.summary) + '</p>' +
            (Array.isArray(job.focus) && job.focus.length
              ? '<div class="focus-row"><span class="focus-row__label">Focus</span><ul class="focus-list">' +
                  job.focus.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') +
                '</ul></div>'
              : '') +
            bulletList(job.bullets, 'bullet-list--dense') +
            '<div class="tech-block">' +
              '<span class="tech-block__label">Technologies</span>' +
              tagList(job.tech, 'tag-list--compact') +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--experience">' +
        '<p class="lead lead--soft">' + esc(CONTENT.experienceIntro || 'Two software engineering internships in Casablanca, working on production SaaS features and full-stack applications.') + '</p>' +
        '<div class="timeline">' + items + '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------- Projects */
  function renderProjects() {
    const projects = CONTENT.projects || [];
    const linksConfig = CONFIG.projectLinks || {};

    const cards = projects.map(function (project) {
      const links = linksConfig[project.id] || {};
      const linkButtons = [];

      if (UI.isHttpUrl(links.repo)) {
        linkButtons.push(
          '<a class="btn btn--ghost btn--sm" href="' + esc(links.repo.trim()) + '" target="_blank" rel="noopener noreferrer">' +
            icon('github', 'icon icon--sm') + '<span>Repository</span>' + icon('external-link', 'icon icon--xs') +
          '</a>'
        );
      }
      if (UI.isHttpUrl(links.demo)) {
        linkButtons.push(
          '<a class="btn btn--ghost btn--sm" href="' + esc(links.demo.trim()) + '" target="_blank" rel="noopener noreferrer">' +
            icon('external-link', 'icon icon--sm') + '<span>Live demo</span>' +
          '</a>'
        );
      }

      const linksHtml = linkButtons.length
        ? linkButtons.join('')
        : '<span class="project-card__pending">' + icon('clock', 'icon icon--xs') + 'Repository &amp; demo links coming soon</span>';

      return (
        '<article class="surface-card project-card" id="project-' + esc(project.id) + '" style="' + vars(project.accent, project.rgb) + '">' +
          '<header class="project-card__head">' +
            '<span class="project-card__icon" aria-hidden="true">' + icon(project.icon, 'icon icon--md') + '</span>' +
            '<div>' +
              '<h3>' + esc(project.name) + '</h3>' +
              '<p class="project-card__tagline">' + esc(project.tagline) + '</p>' +
            '</div>' +
          '</header>' +
          bulletList(project.bullets, 'bullet-list--dense') +
          (project.relevance
            ? '<div class="project-relevance">' +
                '<span class="project-relevance__icon" aria-hidden="true">' + icon('lightbulb', 'icon icon--sm') + '</span>' +
                '<p>' + esc(project.relevance) + '</p>' +
              '</div>'
            : '') +
          '<div class="tech-block">' +
            '<span class="tech-block__label">Stack</span>' +
            tagList(project.stack, 'tag-list--compact') +
          '</div>' +
          '<div class="project-card__links">' + linksHtml + '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--projects">' +
        '<p class="lead lead--soft">Two hands-on projects that show my Java and Spring Boot backend work, Spring AI and MCP integration, Angular front-end development and cloud deployment practices.</p>' +
        '<div class="project-list">' + cards + '</div>' +
      '</div>'
    );
  }

  /* -------------------------------------------------------------- Languages */
  function renderLanguages() {
    const languages = CONTENT.languages || [];
    const cards = languages.map(function (language) {
      const dir = language.rtl ? ' dir="rtl" lang="ar"' : '';
      const native = language.rtl ? ' lang="ar"' : '';
      return (
        '<article class="lang-card" style="' + vars(language.accent, language.rgb) + '"' + dir + '>' +
          '<span class="lang-card__code" dir="ltr">' + esc(language.code) + '</span>' +
          '<span class="lang-card__native"' + native + '>' + esc(language.nativeName) + '</span>' +
          '<div class="lang-card__meta" dir="ltr">' +
            '<span class="lang-card__name">' + esc(language.name) + '</span>' +
            '<span class="pill pill--accent">' + esc(language.level) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--languages">' +
        '<p class="lead lead--soft">Three languages I use to communicate and collaborate.</p>' +
        '<div class="lang-grid">' + cards + '</div>' +
        '<p class="fine-note">' + icon('globe', 'icon icon--xs') + 'Arabic is my native language; French and English are fluent.</p>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------ Career Goals */
  function renderCareer() {
    const goals = CONTENT.careerGoals || {};
    const interests = (goals.interests || []).map(function (item) {
      return (
        '<article class="interest-card" style="' + vars(item.accent, item.rgb) + '">' +
          '<span class="interest-card__icon" aria-hidden="true">' + icon(item.icon, 'icon icon--sm') + '</span>' +
          '<div>' +
            '<h4>' + esc(item.title) + '</h4>' +
            '<p>' + esc(item.description) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--career">' +
        '<p class="lead">' + esc(goals.objective) + '</p>' +
        '<h3 class="subheading"><span class="subheading__index">01</span>Professional interests</h3>' +
        '<div class="interest-grid">' + interests + '</div>' +
        '<div class="callout callout--accent callout--magenta">' +
          '<span class="callout__icon" aria-hidden="true">' + icon('sparkles', 'icon icon--sm') + '</span>' +
          '<div><span class="callout__label">Where I am heading</span><p>' + esc(goals.targetNote) + '</p></div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------- Target Job */
  function renderTargetJob() {
    const job = CONTENT.targetJob || {};
    const fit = job.fit || {};
    const announcement = CONFIG.jobAnnouncement || {};
    const rawJob = announcement.raw || '';
    const jobUrl = UI.isHttpUrl(announcement.url) ? announcement.url.trim() : '';
    const details = job.details || [];

    const detailItems = details.map(function (item) {
      return (
        '<div class="job-meta">' +
          '<span class="job-meta__label">' + icon(item.icon || 'file-text', 'icon icon--xs') + esc(item.label) + '</span>' +
          '<span>' + esc(item.value) + '</span>' +
        '</div>'
      );
    }).join('');

    const techPills = (job.technologies || []).map(function (tech) {
      return '<li class="pill pill--accent">' + icon('check', 'icon icon--xs') + esc(tech) + '</li>';
    }).join('');

    const experienceCards = (job.experience || []).map(function (item) {
      return (
        '<article class="evidence-card" style="' + vars(item.accent, item.rgb) + '">' +
          '<span class="evidence-card__icon" aria-hidden="true">' + icon(item.icon, 'icon icon--sm') + '</span>' +
          '<div class="evidence-card__body">' +
            '<h4>' + esc(item.area) + '</h4>' +
            '<p>' + esc(item.text) + '</p>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    const contributions = (job.contributions || []).map(function (item) {
      return '<li>' + icon('check', 'icon icon--xs') + '<span>' + esc(item) + '</span></li>';
    }).join('');

    const fitRows = (fit.rows || []).map(function (row) {
      return (
        '<article class="fit-row fit-row--' + esc(row.level) + '">' +
          '<div class="fit-row__head">' +
            '<h4>' + esc(row.area) + '</h4>' +
            '<span class="fit-badge fit-badge--' + esc(row.level) + '">' + esc(row.label) + '</span>' +
          '</div>' +
          '<p>' + esc(row.evidence) + '</p>' +
        '</article>'
      );
    }).join('');

    const developing = (fit.developing || []).map(function (item) {
      return '<li>' + esc(item) + '</li>';
    }).join('');

    return (
      '<div class="branch-content branch-content--target">' +
        '<section class="job-hero" style="' + vars('#2dd4bf', '45,212,191') + '">' +
          '<div class="job-hero__top">' +
            '<span class="job-hero__company">' + icon('building', 'icon icon--sm') + esc(job.company) +
              (job.parent ? '<span class="job-hero__parent">· ' + esc(job.parent) + '</span>' : '') +
            '</span>' +
            '<span class="pill pill--accent">' + icon('graduation-cap', 'icon icon--xs') + esc(job.program || job.employment) + '</span>' +
          '</div>' +
          '<p class="job-hero__code">' + icon('file-text', 'icon icon--xs') + '<span>Subject ' + esc(job.code || '') + '</span></p>' +
          '<h3 class="job-hero__position" lang="fr">' + esc(job.position) + '</h3>' +
          '<p class="job-hero__translation">' + esc(job.positionTranslation) + ' <span>· official subject title in French</span></p>' +
          '<p class="job-hero__summary">' + esc(job.summary) + '</p>' +
          '<div class="job-tech">' +
            '<span class="job-tech__label">Technologies explicitly mentioned</span>' +
            '<ul class="job-tech__list">' + techPills + '</ul>' +
          '</div>' +
        '</section>' +

        '<section class="panel-section">' +
          '<div class="section-heading-row">' +
            '<h3 class="subheading"><span class="subheading__index">' + pad2(1) + '</span>Information provided by Sofrecom</h3>' +
            (jobUrl
              ? '<a class="job-source-link" href="' + esc(jobUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="View the original job posting on LinkedIn (opens in a new tab)">' +
                  icon('linkedin', 'icon icon--sm') + '<span>View posting on LinkedIn</span>' + icon('external-link', 'icon icon--xs') +
                '</a>'
              : '') +
          '</div>' +
          '<div class="job-meta-grid job-meta-grid--two">' + detailItems + '</div>' +
          '<details class="job-original">' +
            '<summary>' +
              '<span class="job-original__label">' + icon('file-text', 'icon icon--sm') + '<span>Read the available announcement</span></span>' +
              '<span class="job-original__chevron" aria-hidden="true">' + icon('chevron-down', 'icon icon--sm') + '</span>' +
            '</summary>' +
            '<div class="job-original__body"><pre>' + esc(rawJob) + '</pre></div>' +
          '</details>' +
        '</section>' +

        '<section class="panel-section">' +
          '<h3 class="subheading"><span class="subheading__index">' + pad2(2) + '</span>My relevant existing experience</h3>' +
          '<div class="evidence-list">' + experienceCards + '</div>' +
        '</section>' +

        '<section class="panel-section">' +
          '<div class="section-heading-row">' +
            '<h3 class="subheading"><span class="subheading__index">' + pad2(3) + '</span>Potential contributions to IA-28</h3>' +
            '<span class="pill pill--outline">Possibilities, not claims</span>' +
          '</div>' +
          '<div class="callout callout--accent">' +
            '<span class="callout__icon" aria-hidden="true">' + icon('lightbulb', 'icon icon--sm') + '</span>' +
            '<div><span class="callout__label">How I could help</span><p>' + esc(job.contributionsIntro || '') + '</p></div>' +
          '</div>' +
          '<ul class="check-list check-list--compact check-list--teal contribution-list">' + contributions + '</ul>' +
        '</section>' +

        '<section class="panel-section fit-section" aria-labelledby="fit-title">' +
          '<div class="section-heading-row">' +
            '<h3 class="subheading" id="fit-title"><span class="subheading__index">' + pad2(4) + '</span>Honest fit analysis</h3>' +
            '<span class="pill pill--outline">Honest comparison</span>' +
          '</div>' +
          '<p class="lead lead--soft">' + esc(fit.intro) + '</p>' +
          '<div class="fit-list">' + fitRows + '</div>' +
          '<div class="developing-card">' +
            '<h4>' + icon('triangle-alert', 'icon icon--sm') + 'Areas I am developing</h4>' +
            '<ul class="bullet-list bullet-list--dense">' + developing + '</ul>' +
          '</div>' +
          '<div class="callout callout--accent">' +
            '<span class="callout__icon" aria-hidden="true">' + icon('circle-check', 'icon icon--sm') + '</span>' +
            '<div><span class="callout__label">Bottom line</span><p>' + esc(fit.closing) + '</p></div>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------- Cover Letter */
  function renderLetterBody(letter) {
    const paragraphs = Array.isArray(letter.paragraphs) ? letter.paragraphs : [];
    return (
      '<article class="letter" aria-label="' + esc(letter.documentTitle || 'Cover letter') + '">' +
        '<div class="letter__header">' +
          '<p class="letter__eyebrow">' + esc(letter.documentTitle || 'Cover letter') + '</p>' +
          '<p class="letter__subject">' + esc(letter.subject || '') + '</p>' +
        '</div>' +
        '<p class="letter__greeting">' + esc(letter.greeting || '') + '</p>' +
        paragraphs.map(function (paragraph) { return '<p>' + esc(paragraph) + '</p>'; }).join('') +
        '<div class="letter__closing">' +
          '<p>' + esc(letter.closing || '') + '</p>' +
          '<p class="letter__signature">' + esc(letter.signature || '') + '</p>' +
          '<p class="letter__contact">' + esc(letter.contactLine || '') + '</p>' +
        '</div>' +
      '</article>'
    );
  }

  function renderCoverLetter() {
    const cfg = CONFIG.coverLetter || {};
    const profile = CONFIG.profile || {};
    const job = CONTENT.targetJob || {};
    const primary = cfg.primary || 'fr';
    const keys = [];
    ['fr', 'en'].forEach(function (key) {
      if (cfg[key] && typeof cfg[key] === 'object') keys.push(key);
    });
    keys.sort(function (a, b) { return (a === primary ? -1 : 0) - (b === primary ? -1 : 0); });
    const versions = keys.length ? keys : [primary];

    const tabs = versions.map(function (key, index) {
      const version = cfg[key] || {};
      const active = index === 0;
      return (
        '<button class="letter-lang-tab' + (active ? ' is-active' : '') + '" type="button" role="tab" ' +
          'id="letter-tab-' + esc(key) + '" aria-controls="letter-panel-' + esc(key) + '" ' +
          'aria-selected="' + (active ? 'true' : 'false') + '" tabindex="' + (active ? '0' : '-1') + '" ' +
          'data-letter-tab="' + esc(key) + '" lang="' + (key === 'fr' ? 'fr' : 'en') + '">' +
          '<span class="letter-lang-tab__label">' + esc(version.label || key.toUpperCase()) + '</span>' +
          (version.badge ? '<span class="letter-lang-tab__badge">' + esc(version.badge) + '</span>' : '') +
        '</button>'
      );
    }).join('');

    const panels = versions.map(function (key, index) {
      const version = cfg[key] || {};
      const active = index === 0;
      return (
        '<section class="letter-lang-panel" id="letter-panel-' + esc(key) + '" role="tabpanel" aria-labelledby="letter-tab-' + esc(key) + '" ' +
          'data-letter-panel="' + esc(key) + '" lang="' + (key === 'fr' ? 'fr' : 'en') + '"' + (active ? '' : ' hidden') + '>' +
          '<div class="cover-panel-head">' +
            '<div class="cover-panel-head__title">' +
              '<span class="cover-panel-head__doc">' + icon('file-text', 'icon icon--sm') + '<span>' + esc(version.documentTitle || 'Cover letter') + '</span></span>' +
              '<span class="cover-panel-head__meta">' + esc(version.label || '') + (version.badge ? ' · ' + esc(version.badge) : '') + '</span>' +
            '</div>' +
            '<button class="btn btn--primary btn--sm copy-btn" type="button" data-copy="cover" data-lang="' + esc(key) + '" ' +
              'aria-label="' + esc('Copy cover letter — ' + (version.label || key)) + '">' +
              '<span class="copy-btn__icon">' + icon('copy', 'icon icon--sm') + '</span>' +
              '<span class="copy-btn__label">' + esc(version.copyLabel || 'Copy Cover Letter') + '</span>' +
            '</button>' +
          '</div>' +
          renderLetterBody(version) +
        '</section>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--cover">' +
        '<div class="cover-toolbar">' +
          '<p class="cover-toolbar__note">' + icon('mail', 'icon icon--sm') +
            '<span>Tailored to <strong>' + esc(job.company || 'Sofrecom Maroc') + '</strong> — ' + esc(job.program || 'Stage PFE 2027') +
            ', subject <strong>' + esc(job.code || 'IA-28') + '</strong>. French is the primary version; English is optional.</span>' +
          '</p>' +
          '<div class="letter-lang-tabs" role="tablist" aria-label="Cover letter language">' + tabs + '</div>' +
        '</div>' +
        panels +
        '<div class="panel-inline-actions">' +
          '<a class="btn btn--ghost btn--sm" href="' + esc(profile.cv || '#') + '" download="' + esc(profile.cvFileName || 'CV.pdf') + '">' +
            icon('download', 'icon icon--sm') + '<span>Download CV (PDF)</span>' +
          '</a>' +
          '<a class="btn btn--ghost btn--sm" href="mailto:' + esc(profile.email || '') + '">' +
            icon('send', 'icon icon--sm') + '<span>Email me</span>' +
          '</a>' +
        '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------ Videos */
  function renderVideos() {
    const videos = CONFIG.videos || [];
    const cards = videos.map(function (video, index) {
      const scriptBlock = video.script
        ? '<div class="script-block">' +
            '<div class="script-block__head">' +
              '<span class="script-block__title">' + icon('file-text', 'icon icon--sm') + 'Script</span>' +
              '<button class="btn btn--ghost btn--sm copy-btn" type="button" data-copy="script" data-video-id="' + esc(video.id) + '">' +
                '<span class="copy-btn__icon">' + icon('copy', 'icon icon--sm') + '</span>' +
                '<span class="copy-btn__label">Copy Script</span>' +
              '</button>' +
            '</div>' +
            '<pre class="script-block__text">' + esc(video.script) + '</pre>' +
          '</div>'
        : '';

      const highlights = Array.isArray(video.highlights) && video.highlights.length
        ? '<div class="video-highlights">' +
            '<span class="video-highlights__label">Sections covered</span>' +
            tagList(video.highlights, 'tag-list--compact') +
          '</div>'
        : '';

      return (
        '<article class="video-card" style="' + vars(video.accent, video.rgb) + '">' +
          '<header class="video-card__head">' +
            '<span class="video-card__icon" aria-hidden="true">' + icon(video.icon || 'video', 'icon icon--sm') + '</span>' +
            '<div class="video-card__title-wrap">' +
              '<span class="video-card__index">Video ' + (index + 1) + '</span>' +
              '<h3>' + esc(video.title) + '</h3>' +
            '</div>' +
            '<span class="pill pill--accent">' + icon('clock', 'icon icon--xs') + esc(video.duration) + '</span>' +
          '</header>' +
          '<p class="video-card__description">' + esc(video.description) + '</p>' +
          UI.renderVideoFrame(video) +
          highlights +
          scriptBlock +
        '</article>'
      );
    }).join('');

    return (
      '<div class="branch-content branch-content--videos">' +
        '<p class="lead lead--soft">Three short videos presenting my profile, my main project and this Hyperdoc. The scripts are included below the first two players and can be copied in one click.</p>' +
        '<div class="video-list">' + cards + '</div>' +
      '</div>'
    );
  }

  const VIEWS = {
    about: renderAbout,
    education: renderEducation,
    skills: renderSkills,
    experience: renderExperience,
    projects: renderProjects,
    languages: renderLanguages,
    career: renderCareer,
    target: renderTargetJob,
    cover: renderCoverLetter,
    videos: renderVideos
  };

  window.HYPERDOC_BRANCH_VIEWS = {
    render: function (key) {
      return VIEWS[key] ? VIEWS[key]() : '';
    }
  };
})();
