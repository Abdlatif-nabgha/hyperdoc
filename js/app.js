/* ==========================================================================
   HYPERDOC APP — radial mind map, branch panel and accessible interactions.
   Vanilla JS, no dependencies. Content lives in js/config.js + js/content.js.
   ========================================================================== */
(function () {
  'use strict';

  const UI = window.HYPERDOC_UI;
  const HOME = window.HYPERDOC_HOME_VIEWS;
  const BRANCH_VIEWS = window.HYPERDOC_BRANCH_VIEWS;
  const CONFIG = window.HYPERDOC_CONFIG || {};

  /* ------------------------------------------------------------ Geometry */
  const STAGE = { width: 1120, height: 680, centerX: 560, centerY: 340, cardHalfWidth: 174 };
  const NODE = { width: 276, height: 66, leftOffsets: [40, 18, 6, 18, 40], tops: [35, 171, 307, 443, 579] };

  const BRANCHES = [
    { key: 'about', label: 'About Me', icon: 'user', accent: '#ff6b3d', rgb: '255,107,61', eyebrow: 'Profile', column: 'left', row: 0 },
    { key: 'education', label: 'Education', icon: 'graduation-cap', accent: '#6aa9ff', rgb: '106,169,255', eyebrow: 'Academic path', column: 'left', row: 1 },
    { key: 'skills', label: 'Technical Skills', icon: 'code', accent: '#5cc9ea', rgb: '92,201,234', eyebrow: 'Toolbox', column: 'left', row: 2 },
    { key: 'experience', label: 'Professional Experience', icon: 'briefcase', accent: '#f5b84b', rgb: '245,184,75', eyebrow: 'Internships', column: 'left', row: 3 },
    { key: 'projects', label: 'Personal Projects', icon: 'rocket', accent: '#ff7e6b', rgb: '255,126,107', eyebrow: 'Selected work', column: 'left', row: 4 },
    { key: 'languages', label: 'Languages', icon: 'languages', accent: '#6fe3b8', rgb: '111,227,184', eyebrow: 'Communication', column: 'right', row: 0 },
    { key: 'career', label: 'Career Goals', icon: 'target', accent: '#b39bff', rgb: '179,155,255', eyebrow: 'Direction', column: 'right', row: 1 },
    { key: 'target', label: 'Target Job', icon: 'building', accent: '#47d7c4', rgb: '71,215,196', eyebrow: 'Application target', column: 'right', row: 2 },
    { key: 'cover', label: 'Cover Letter', icon: 'file-text', accent: '#ef8bcf', rgb: '239,139,207', eyebrow: 'Application', column: 'right', row: 3 },
    { key: 'videos', label: 'Videos', icon: 'video', accent: '#8d9cff', rgb: '141,156,255', eyebrow: 'Media', column: 'right', row: 4 }
  ];

  BRANCHES.forEach(function (branch) {
    const index = branch.row;
    branch.position = branch.column === 'left'
      ? { x: NODE.leftOffsets[index], y: NODE.tops[index] }
      : { x: STAGE.width - NODE.width - NODE.leftOffsets[index], y: NODE.tops[index] };
  });

  const BRANCH_BY_KEY = {};
  BRANCHES.forEach(function (branch) { BRANCH_BY_KEY[branch.key] = branch; });

  const icon = UI.icon;
  const esc = UI.escapeHtml;
  const $ = function (selector, root) { return (root || document).querySelector(selector); };
  const $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  const desktopQuery = window.matchMedia('(min-width: 1081px)');
  const drawerQuery = window.matchMedia('(max-width: 1080px)');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let els = {};
  let activeBranchKey = null;
  let lastFocusedOutside = null;
  let toastTimer = null;

  /* ============================================================== Map render */
  function buildLinePath(branch) {
    const pos = branch.position;
    const nodeCenterY = pos.y + NODE.height / 2;
    const isLeft = branch.column === 'left';
    const sx = isLeft ? STAGE.centerX - STAGE.cardHalfWidth : STAGE.centerX + STAGE.cardHalfWidth;
    const sy = STAGE.centerY + (nodeCenterY - STAGE.centerY) * 0.28;
    const ex = isLeft ? pos.x + NODE.width - 2 : pos.x + 2;
    const dir = isLeft ? -1 : 1;
    const gap = Math.abs(ex - sx);
    const c = Math.max(24, gap * 0.5);
    return (
      'M ' + sx + ' ' + sy +
      ' C ' + (sx + dir * c) + ' ' + sy +
      ', ' + (ex - dir * c) + ' ' + nodeCenterY +
      ', ' + ex + ' ' + nodeCenterY
    );
  }

  function renderBranchLines() {
    const ns = 'http://www.w3.org/2000/svg';
    BRANCHES.forEach(function (branch, index) {
      const d = buildLinePath(branch);
      const group = document.createElementNS(ns, 'g');
      group.setAttribute('class', 'branch-line');
      group.setAttribute('data-line', branch.key);
      group.style.setProperty('--accent', branch.accent);
      group.style.setProperty('--rgb', branch.rgb);
      group.style.setProperty('--i', index);

      const glow = document.createElementNS(ns, 'path');
      glow.setAttribute('class', 'branch-line__glow');
      glow.setAttribute('d', d);

      const base = document.createElementNS(ns, 'path');
      base.setAttribute('class', 'branch-line__base');
      base.setAttribute('d', d);
      base.setAttribute('pathLength', '1');

      /* Connector port where the line meets the branch module */
      const pos = branch.position;
      const port = document.createElementNS(ns, 'circle');
      port.setAttribute('class', 'branch-line__port');
      port.setAttribute('cx', branch.column === 'left' ? pos.x + NODE.width - 2 : pos.x + 2);
      port.setAttribute('cy', pos.y + NODE.height / 2);
      port.setAttribute('r', '3');

      group.appendChild(glow);
      group.appendChild(base);
      group.appendChild(port);
      els.linesSvg.appendChild(group);
    });
  }

  function renderProfileCard() {
    const card = document.createElement('article');
    card.className = 'profile-card';
    card.id = 'profile-card';
    card.setAttribute('aria-labelledby', 'profile-name');
    card.innerHTML = HOME.profileCard();
    els.stage.appendChild(card);

    const avatar = $('.profile-card__avatar', card);
    const img = avatar ? $('img', avatar) : null;
    if (avatar && img) {
      const showFallback = function () {
        avatar.classList.add('is-fallback');
        if (img.parentNode) img.parentNode.removeChild(img);
      };
      img.addEventListener('error', showFallback);
      if (img.complete && img.naturalWidth === 0) showFallback();
    }
  }

  function renderBranchNodes() {
    BRANCHES.forEach(function (branch, index) {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'branch-node';
      node.dataset.branch = branch.key;
      node.dataset.column = branch.column;
      node.style.left = branch.position.x + 'px';
      node.style.top = branch.position.y + 'px';
      node.style.setProperty('--accent', branch.accent);
      node.style.setProperty('--rgb', branch.rgb);
      node.style.setProperty('--i', index);
      node.setAttribute('aria-label', 'Open ' + branch.label + ' branch');
      node.setAttribute('aria-expanded', 'false');
      node.setAttribute('aria-controls', 'branch-panel');
      node.innerHTML =
        '<span class="branch-node__icon" aria-hidden="true">' + icon(branch.icon, 'icon icon--md') + '</span>' +
        '<span class="branch-node__label">' + esc(branch.label) + '</span>' +
        '<span class="branch-node__chevron" aria-hidden="true">' + icon('arrow-up-right', 'icon icon--xs') + '</span>';
      els.stage.appendChild(node);
    });
  }

  function renderSwitcher() {
    els.panelSwitcher.innerHTML = BRANCHES.map(function (branch) {
      return (
        '<button class="panel-tab" type="button" data-switch-branch="' + branch.key + '" ' +
          'style="--accent:' + branch.accent + ';--rgb:' + branch.rgb + '">' +
          '<span class="panel-tab__dot" aria-hidden="true"></span>' +
          '<span>' + esc(branch.label) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function updateStageScale() {
    if (!els.stage || !els.stageViewport) return;
    if (!desktopQuery.matches) {
      els.stage.style.removeProperty('--stage-scale');
      return;
    }
    const rect = els.stageViewport.getBoundingClientRect();
    const availableWidth = Math.max(rect.width - 24, 320);
    const availableHeight = Math.max(rect.height - 8, 320);
    const scale = Math.min(availableWidth / STAGE.width, availableHeight / STAGE.height, 1.08);
    els.stage.style.setProperty('--stage-scale', scale.toFixed(4));
  }

  /* =============================================================== Panel logic */
  function renderBranch(key) {
    return BRANCH_VIEWS.render(key);
  }

  function openBranch(key, options) {
    options = options || {};
    const branch = BRANCH_BY_KEY[key];
    if (!branch) return;

    const wasOpen = activeBranchKey !== null;
    const trigger = options.trigger || null;
    if (trigger) lastFocusedOutside = trigger;
    else if (!wasOpen && document.activeElement instanceof HTMLElement) lastFocusedOutside = document.activeElement;

    const index = BRANCHES.indexOf(branch);
    activeBranchKey = key;

    /* Highlight the active node and its curved connector */
    els.stage.classList.add('has-active');
    $$('.branch-node', els.stage).forEach(function (node) {
      const active = node.dataset.branch === key;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-expanded', active ? 'true' : 'false');
    });
    $$('.branch-line', els.linesSvg).forEach(function (line) {
      line.classList.toggle('is-active', line.dataset.line === key);
    });

    /* Panel chrome */
    els.panel.style.setProperty('--panel-accent', branch.accent);
    els.panel.style.setProperty('--panel-rgb', branch.rgb);
    els.panelIcon.innerHTML = icon(branch.icon, 'icon icon--md');
    els.panelEyebrow.textContent = branch.eyebrow + ' · ' + String(index + 1).padStart(2, '0') + ' / ' + BRANCHES.length;
    els.panelTitle.textContent = branch.label;
    els.panelBody.innerHTML = renderBranch(key);
    els.panelBody.scrollTop = 0;

    $$('.panel-tab', els.panelSwitcher).forEach(function (tab) {
      const active = tab.dataset.switchBranch === key;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });

    const prev = BRANCHES[(index - 1 + BRANCHES.length) % BRANCHES.length];
    const next = BRANCHES[(index + 1) % BRANCHES.length];
    els.prevBtn.dataset.targetBranch = prev.key;
    els.nextBtn.dataset.targetBranch = next.key;
    els.prevName.textContent = prev.label;
    els.nextName.textContent = next.label;
    els.count.textContent = String(index + 1).padStart(2, '0') + ' / ' + BRANCHES.length;

    /* Show panel */
    els.panel.setAttribute('aria-hidden', 'false');
    els.panel.setAttribute('aria-modal', drawerQuery.matches ? 'true' : 'false');
    els.panel.inert = false;
    document.body.classList.add('is-panel-open');

    requestAnimationFrame(function () {
      if (options.projectId) scrollPanelToProject(options.projectId);
      const activeTab = $('.panel-tab.is-active', els.panelSwitcher);
      if (activeTab) activeTab.scrollIntoView({ behavior: reducedMotionQuery.matches ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      if (options.focusPanel) {
        try { els.closeBtn.focus({ preventScroll: true }); } catch (err) { els.closeBtn.focus(); }
      }
    });

    updateStageScale();
  }

  function scrollPanelToProject(projectId) {
    const safeId = String(projectId).replace(/[^a-zA-Z0-9_-]/g, '');
    const target = els.panelBody.querySelector('#project-' + safeId);
    if (!target) return;
    const bodyRect = els.panelBody.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const top = targetRect.top - bodyRect.top + els.panelBody.scrollTop - 14;
    els.panelBody.scrollTo({ top: Math.max(0, top), behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
  }

  function closePanel(options) {
    options = options || {};
    if (!activeBranchKey) return;

    const focusTarget = lastFocusedOutside;
    activeBranchKey = null;
    lastFocusedOutside = null;

    document.body.classList.remove('is-panel-open');
    els.panel.setAttribute('aria-hidden', 'true');
    els.panel.setAttribute('aria-modal', 'false');
    els.panel.inert = true;
    els.stage.classList.remove('has-active');

    $$('.branch-node', els.stage).forEach(function (node) {
      node.classList.remove('is-active');
      node.setAttribute('aria-expanded', 'false');
    });
    $$('.branch-line', els.linesSvg).forEach(function (line) {
      line.classList.remove('is-active');
    });

    if (options.restoreFocus !== false && focusTarget && document.contains(focusTarget)) {
      try { focusTarget.focus({ preventScroll: true }); } catch (err) { focusTarget.focus(); }
    }
    updateStageScale();
  }

  function stepBranch(step) {
    if (!activeBranchKey) return;
    const current = BRANCH_BY_KEY[activeBranchKey];
    const index = BRANCHES.indexOf(current);
    const target = BRANCHES[(index + step + BRANCHES.length) % BRANCHES.length];
    openBranch(target.key, { focusPanel: true });
  }

  function getPanelFocusable() {
    return $$('a[href], button:not([disabled]), iframe, summary, [tabindex]:not([tabindex="-1"])', els.panel)
      .filter(function (el) { return el.getClientRects().length > 0; });
  }

  function trapFocus(event) {
    const focusables = getPanelFocusable();
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !els.panel.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !els.panel.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ================================================================== Copy + toast */
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('is-visible'); }, 2400);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    if (area.parentNode) area.parentNode.removeChild(area);
    return ok;
  }

  function flashCopyButton(button, label) {
    if (button._copyTimer) clearTimeout(button._copyTimer);
    if (!button._copyOriginalHtml) button._copyOriginalHtml = button.innerHTML;
    button.classList.add('is-copied');
    button.innerHTML = icon('check', 'icon icon--sm copy-btn__icon') + '<span class="copy-btn__label">' + esc(label || 'Copied!') + '</span>';
    button._copyTimer = setTimeout(function () {
      if (button._copyOriginalHtml) {
        button.innerHTML = button._copyOriginalHtml;
        button._copyOriginalHtml = null;
      }
      button.classList.remove('is-copied');
      button._copyTimer = null;
    }, 2200);
  }

  function handleCopy(button) {
    const type = button.dataset.copy;
    let text = '';

    let message = 'Copied to clipboard';
    let copiedLabel = 'Copied!';

    if (type === 'cover') {
      const version = UI.getCoverLetterVersion(button.dataset.lang);
      text = UI.buildCoverLetterText(button.dataset.lang);
      message = version.toast || 'Cover letter copied to clipboard';
      copiedLabel = version.copiedLabel || 'Copied!';
    } else if (type === 'script') {
      const videos = CONFIG.videos || [];
      const video = videos.find(function (item) { return item.id === button.dataset.videoId; });
      text = video && video.script ? video.script : '';
      message = 'Script copied to clipboard';
    }

    if (!text) return;

    copyToClipboard(text).then(function (success) {
      if (success) {
        showToast(message);
        flashCopyButton(button, copiedLabel);
      } else {
        showToast('Could not copy automatically — please select the text manually');
      }
    });
  }

  /* --------------------------------------------- Cover letter language tabs */
  function activateLetterTab(tab) {
    const lang = tab.dataset.letterTab;
    $$('[data-letter-tab]', els.panelBody).forEach(function (item) {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
      item.tabIndex = active ? 0 : -1;
    });
    $$('[data-letter-panel]', els.panelBody).forEach(function (panel) {
      panel.hidden = panel.dataset.letterPanel !== lang;
    });
  }

  function handlePanelBodyKeydown(event) {
    const tab = event.target instanceof Element ? event.target.closest('.letter-lang-tab') : null;
    if (!tab) return;
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(event.key) === -1) return;

    const tabs = $$('.letter-lang-tab', els.panelBody);
    let index = tabs.indexOf(tab);
    if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') index = 0;
    else index = tabs.length - 1;

    event.preventDefault();
    tabs[index].focus();
    activateLetterTab(tabs[index]);
  }

  /* ================================================================ Events */
  function handleDocumentClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const node = target.closest('.branch-node');
    if (node) {
      openBranch(node.dataset.branch, { trigger: node, focusPanel: true });
      return;
    }

    const openTrigger = target.closest('[data-open-branch]');
    if (openTrigger) {
      openBranch(openTrigger.dataset.openBranch, {
        trigger: openTrigger,
        focusPanel: true,
        projectId: openTrigger.dataset.project || null
      });
      return;
    }

    const switchButton = target.closest('[data-switch-branch]');
    if (switchButton) {
      openBranch(switchButton.dataset.switchBranch, { focusPanel: false });
      return;
    }

    const letterTab = target.closest('[data-letter-tab]');
    if (letterTab) {
      activateLetterTab(letterTab);
      return;
    }

    const copyButton = target.closest('[data-copy]');
    if (copyButton) handleCopy(copyButton);
  }

  function handleNodeKeydown(event) {
    const node = event.target instanceof Element ? event.target.closest('.branch-node') : null;
    if (!node) return;
    const branch = BRANCH_BY_KEY[node.dataset.branch];
    if (!branch) return;

    let targetBranch = null;

    if (desktopQuery.matches) {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        const column = BRANCHES.filter(function (item) { return item.column === branch.column; });
        const index = column.indexOf(branch);
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        targetBranch = column[(index + delta + column.length) % column.length];
      } else if ((event.key === 'ArrowLeft' && branch.column === 'right') || (event.key === 'ArrowRight' && branch.column === 'left')) {
        const otherColumn = branch.column === 'right' ? 'left' : 'right';
        targetBranch = BRANCHES.find(function (item) { return item.column === otherColumn && item.row === branch.row; });
      }
    } else if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(event.key) !== -1) {
      const index = BRANCHES.indexOf(branch);
      const delta = (event.key === 'ArrowRight' || event.key === 'ArrowDown') ? 1 : -1;
      targetBranch = BRANCHES[(index + delta + BRANCHES.length) % BRANCHES.length];
    }

    if (targetBranch) {
      event.preventDefault();
      const nextNode = $('.branch-node[data-branch="' + targetBranch.key + '"]', els.stage);
      if (nextNode) nextNode.focus();
    }
  }

  function handleSwitcherKeydown(event) {
    const current = event.target instanceof Element ? event.target.closest('.panel-tab') : null;
    if (!current) return;
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(event.key) === -1) return;

    event.preventDefault();
    const tabs = $$('.panel-tab', els.panelSwitcher);
    let index = tabs.indexOf(current);
    if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') index = 0;
    else index = tabs.length - 1;

    const nextTab = tabs[index];
    nextTab.focus();
    openBranch(nextTab.dataset.switchBranch, { focusPanel: false });
  }

  function handleGlobalKeydown(event) {
    if (event.key === 'Escape' && activeBranchKey) {
      event.preventDefault();
      closePanel();
      return;
    }
    if (!activeBranchKey) return;

    if (event.altKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      stepBranch(event.key === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (event.key === 'Tab' && drawerQuery.matches) trapFocus(event);
  }

  function bindEvents() {
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleGlobalKeydown);

    els.stage.addEventListener('keydown', handleNodeKeydown);
    els.panelSwitcher.addEventListener('keydown', handleSwitcherKeydown);
    els.panelBody.addEventListener('keydown', handlePanelBodyKeydown);
    els.closeBtn.addEventListener('click', function () { closePanel(); });
    els.backdrop.addEventListener('click', function () { closePanel(); });

    els.prevBtn.addEventListener('click', function () {
      const key = els.prevBtn.dataset.targetBranch;
      if (key) openBranch(key, { focusPanel: false });
    });
    els.nextBtn.addEventListener('click', function () {
      const key = els.nextBtn.dataset.targetBranch;
      if (key) openBranch(key, { focusPanel: false });
    });

    $$('.site-header a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (activeBranchKey) closePanel({ restoreFocus: false });
      });
    });

    const updateHeader = function () {
      els.header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    window.addEventListener('resize', updateStageScale);
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(updateStageScale);
      observer.observe(els.stageViewport);
    }

    const onMediaChange = function () {
      updateStageScale();
      if (activeBranchKey) els.panel.setAttribute('aria-modal', drawerQuery.matches ? 'true' : 'false');
    };
    if (typeof drawerQuery.addEventListener === 'function') {
      drawerQuery.addEventListener('change', onMediaChange);
      desktopQuery.addEventListener('change', onMediaChange);
    } else {
      drawerQuery.addListener(onMediaChange);
      desktopQuery.addListener(onMediaChange);
    }
  }

  /* =================================================================== Init */
  function hydrateStaticIcons() {
    $$('[data-icon]').forEach(function (el) {
      el.innerHTML = icon(el.dataset.icon, 'icon');
    });
  }

  function cacheElements() {
    els = {
      header: $('#site-header'),
      stage: $('#mindmap'),
      linesSvg: $('#branch-lines'),
      stageViewport: $('#stage-viewport'),
      panel: $('#branch-panel'),
      backdrop: $('#panel-backdrop'),
      panelBody: $('#panel-body'),
      panelTitle: $('#panel-title'),
      panelEyebrow: $('#panel-eyebrow'),
      panelIcon: $('#panel-icon'),
      panelSwitcher: $('#panel-switcher'),
      closeBtn: $('#panel-close'),
      prevBtn: $('#panel-prev'),
      nextBtn: $('#panel-next'),
      prevName: $('#panel-prev-name'),
      nextName: $('#panel-next-name'),
      count: $('#panel-count'),
      featured: $('#featured-projects'),
      homeVideoFrame: $('#home-video-frame'),
      contactCard: $('#home-contact-card'),
      toast: $('#toast'),
      footerYear: $('#footer-year')
    };
  }

  function init() {
    cacheElements();
    hydrateStaticIcons();

    renderProfileCard();
    renderBranchNodes();
    renderBranchLines();
    renderSwitcher();

    if (els.featured) els.featured.innerHTML = HOME.featuredProjects();
    if (els.homeVideoFrame) els.homeVideoFrame.innerHTML = HOME.homeVideo();
    if (els.contactCard) els.contactCard.innerHTML = HOME.contactCard();
    if (els.footerYear) els.footerYear.textContent = '2027';

    els.panel.inert = true;
    bindEvents();
    updateStageScale();
    requestAnimationFrame(updateStageScale);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
