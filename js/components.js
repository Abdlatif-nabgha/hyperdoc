/* ==========================================================================
   SHARED UI HELPERS — escaping, icons, tags, video embed parsing
   Exposes reusable helpers under window.HYPERDOC_UI.
   ========================================================================== */
(function () {
  'use strict';

  const ICONS = window.HYPERDOC_ICONS || {};
  const CONFIG = window.HYPERDOC_CONFIG || {};

  const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return HTML_ESCAPES[ch];
    });
  }

  /** Return an inline SVG icon. `name` falls back to sparkles. */
  function icon(name, className) {
    const markup = ICONS[name] || ICONS.sparkles || '';
    return (
      '<svg class="' + (className || 'icon') + '" viewBox="0 0 24 24" width="24" height="24" ' +
      'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' + markup + '</svg>'
    );
  }

  /** Wrap a list of strings as chips. */
  function tagList(items, className) {
    const list = (items || []).map(function (item) {
      return '<li>' + escapeHtml(item) + '</li>';
    }).join('');
    return '<ul class="tag-list ' + (className || '') + '">' + list + '</ul>';
  }

  /** Bulleted list with a subtle dot marker. */
  function bulletList(items, extraClass) {
    const list = (items || []).map(function (item) {
      return '<li>' + escapeHtml(item) + '</li>';
    }).join('');
    return '<ul class="bullet-list ' + (extraClass || '') + '">' + list + '</ul>';
  }

  /** Checklist with a check icon. */
  function checkList(items, extraClass) {
    const list = (items || []).map(function (item) {
      return '<li>' + icon('check', 'icon icon--xs') + '<span>' + escapeHtml(item) + '</span></li>';
    }).join('');
    return '<ul class="check-list ' + (extraClass || '') + '">' + list + '</ul>';
  }

  function isHttpUrl(url) {
    return typeof url === 'string' && /^https?:\/\/[^\s]+$/i.test(url.trim());
  }

  function prettyUrl(url) {
    return String(url || '')
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./i, '')
      .replace(/\/$/, '');
  }

  /** Extract a Google Drive file ID from a share / view / preview link. */
  function getDriveFileId(url) {
    const patterns = [
      /drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i,
      /drive\.google\.com\/open\?(?:.*&)?id=([A-Za-z0-9_-]+)/i,
      /drive\.google\.com\/uc\?(?:.*&)?id=([A-Za-z0-9_-]+)/i,
      /drive\.google\.com\/thumbnail\?(?:.*&)?id=([A-Za-z0-9_-]+)/i
    ];
    for (let i = 0; i < patterns.length; i += 1) {
      const match = String(url || '').match(patterns[i]);
      if (match) return match[1];
    }
    return '';
  }

  /**
   * Resolve a YouTube link / ID, a Google Drive share link (embedded via
   * Drive's /preview player) or a direct embed URL into an embeddable URL.
   */
  function getVideoEmbedUrl(video) {
    if (!video) return '';

    const direct = typeof video.embedUrl === 'string' ? video.embedUrl.trim() : '';
    if (/^https:\/\/[^\s]+$/i.test(direct)) {
      const driveId = getDriveFileId(direct);
      // Convert a normal Drive share/view link into its inline preview player.
      if (driveId && !/\/preview(?:\?|$)/i.test(direct)) {
        return 'https://drive.google.com/file/d/' + driveId + '/preview';
      }
      return direct;
    }

    const raw = typeof video.youtubeUrl === 'string' ? video.youtubeUrl.trim() : '';
    if (!raw) return '';

    // Google Drive share link -> inline preview player (file must be shared
    // as "Anyone with the link — Viewer").
    const driveId = getDriveFileId(raw);
    if (driveId) return 'https://drive.google.com/file/d/' + driveId + '/preview';

    // Already an embed URL
    if (/^https:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\//i.test(raw)) return raw;

    let id = '';
    const patterns = [
      /youtube\.com\/watch\?(?:.*&)?v=([A-Za-z0-9_-]{6,})/i,
      /youtu\.be\/([A-Za-z0-9_-]{6,})/i,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{6,})/i,
      /youtube\.com\/live\/([A-Za-z0-9_-]{6,})/i,
      /youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{6,})/i
    ];
    for (let i = 0; i < patterns.length; i += 1) {
      const match = raw.match(patterns[i]);
      if (match) { id = match[1]; break; }
    }
    if (!id && /^[A-Za-z0-9_-]{6,}$/.test(raw)) id = raw;

    return id ? 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0' : '';
  }

  /** Responsive 16:9 video player, or an elegant placeholder until a URL exists. */
  function renderVideoFrame(video) {
    if (!video) return '';
    const embedUrl = getVideoEmbedUrl(video);
    const accent = video.accent || '#5b9cff';
    const rgb = video.rgb || '91,156,255';

    if (embedUrl) {
      return (
        '<div class="video-frame video-frame--embed" data-video-id="' + escapeHtml(video.id) + '">' +
          '<iframe src="' + escapeHtml(embedUrl) + '" title="' + escapeHtml(video.title) + ' video" ' +
          'loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" ' +
          'referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
        '</div>'
      );
    }

    return (
      '<div class="video-frame video-frame--placeholder" data-video-id="' + escapeHtml(video.id) + '" ' +
        'style="--accent:' + escapeHtml(accent) + ';--rgb:' + escapeHtml(rgb) + '" role="img" ' +
        'aria-label="' + escapeHtml(video.title) + ' video placeholder — coming soon">' +
        '<div class="video-placeholder">' +
          '<span class="video-placeholder__play" aria-hidden="true">' + icon('play', 'icon icon--md') + '</span>' +
          '<p class="video-placeholder__title">' + escapeHtml(video.title) + ' · coming soon</p>' +
          '<p class="video-placeholder__hint">' + escapeHtml(video.placeholderHint || 'Video coming soon — check back shortly.') + '</p>' +
          '<span class="video-placeholder__duration">' + icon('clock', 'icon icon--xs') + escapeHtml(video.duration || '') + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  /** Resolve one language version of the cover letter (fr = primary, en = optional). */
  function getCoverLetterVersion(lang) {
    const cfg = CONFIG.coverLetter || {};
    const key = lang || cfg.primary || 'fr';
    if (cfg[key] && typeof cfg[key] === 'object' && Array.isArray(cfg[key].paragraphs)) return cfg[key];
    if (Array.isArray(cfg.paragraphs)) return cfg; // simple single-language shape
    return {};
  }

  function buildCoverLetterText(lang) {
    const letter = getCoverLetterVersion(lang);
    const paragraphs = Array.isArray(letter.paragraphs) ? letter.paragraphs : [];
    return [
      letter.subject || '',
      '',
      letter.greeting || '',
      '',
      paragraphs.join('\n\n'),
      '',
      letter.closing || '',
      letter.signature || '',
      letter.contactLine || ''
    ].join('\n').trim();
  }

  window.HYPERDOC_UI = {
    escapeHtml: escapeHtml,
    icon: icon,
    tagList: tagList,
    bulletList: bulletList,
    checkList: checkList,
    isHttpUrl: isHttpUrl,
    prettyUrl: prettyUrl,
    getVideoEmbedUrl: getVideoEmbedUrl,
    renderVideoFrame: renderVideoFrame,
    getCoverLetterVersion: getCoverLetterVersion,
    buildCoverLetterText: buildCoverLetterText
  };
})();
