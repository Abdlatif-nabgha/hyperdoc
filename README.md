# Abd Latif NABGHA — Interactive Hyperdoc CV

A static, dependency-free interactive portfolio for **Abd Latif NABGHA** — Software Engineering Student, Java Backend Developer and AI Integration Enthusiast — built with vanilla HTML, CSS and JavaScript.

The homepage is a radial mind map of 10 branches around a central profile card. Selecting a branch highlights its curved connector and opens a side panel with the full content. The site is currently tailored to the **Sofrecom Maroc (Orange Group) Stage PFE 2027** opportunity, subject **IA-28 — « Assistant IA pour les Achats et les Astreintes »**.

## What is inside

| Area | Where |
| --- | --- |
| Page shell, metadata, homepage sections, panel markup | `index.html` |
| Design tokens, layout, components (plain CSS) | `css/tokens.css`, `css/mindmap.css`, `css/panel.css`, `css/panel-views.css`, `css/home.css` |
| Editable profile, project links, videos, cover letters, announcement extract | `js/config.js` |
| CV-sourced content for the 10 branches (about, education, skills, experience, projects, languages, career goals, target job IA-28) | `js/content.js` |
| Shared UI helpers (icons, video frames, cover-letter text) | `js/components.js`, `js/icons.js` |
| Branch panel HTML renderers | `js/views-branches.js` |
| Homepage section HTML renderers | `js/views-home.js` |
| Mind map rendering, panel state, keyboard support, copy buttons | `js/app.js` |
| Photo, CV PDF, favicon, self-hosted fonts | `public/assets/` |
| GitHub Pages workflow | `.github/workflows/pages.yml` |

No build step, no backend, no database, no authentication and no external JavaScript or font requests. The only third-party request happens after you add a YouTube/Vimeo link, when the video iframe loads.

## Local preview

From the project root:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>. Any static server works (`npx serve`, VS Code Live Server, etc.). Opening `index.html` directly with `file://` mostly works too, but a local server is recommended for the clipboard API and relative asset paths.

## Deploy to GitHub Pages

This repository is already prepared for GitHub Pages: all paths are relative, so the site works at `https://<user>.github.io/` or at `https://<user>.github.io/<repo>/`.

### Option A — GitHub Actions (included workflow)

1. Create a repository on GitHub and push this folder (the workflow assumes the default branch is `main`; update `.github/workflows/pages.yml` if yours is `master`):

   ```bash
   git init
   git add .
   git commit -m "Publish Hyperdoc portfolio"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

2. On GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the **Deploy Hyperdoc to GitHub Pages** workflow manually). The site is published at the URL shown in the workflow output.

### Option B — Deploy from a branch

In **Settings → Pages**, choose **Deploy from a branch**, select your branch and the `/ (root)` folder. The `.nojekyll` file is already included so files are served as-is.

## Customizing the site

Everything editable is commented in `js/config.js` and `js/content.js`.

### Replace the photo

Replace `public/assets/profile.jpg` with your own square image (JPG/PNG, at least 400 × 400 px). Keep the same path or update `profile.photo` in `js/config.js`. If the image is missing or fails to load, the card automatically falls back to the initials (`profile.initials`, default `AN`) — no fake photo is generated.

### Replace the CV

Replace `public/assets/Abdlatif_NABGHA_en.pdf` and update these values in `js/config.js` if the filename changes:

```js
profile: {
  cv: 'public/assets/Your_CV.pdf',
  cvFileName: 'Your_CV.pdf'
}
```

### Add the three video URLs

In `js/config.js`, open the `videos` array and paste a link into `youtubeUrl` for each entry:

```js
videos: [
  { id: 'video-resume',  youtubeUrl: 'https://www.youtube.com/watch?v=VIDEO_ID', ... },
  { id: 'project-pitch', youtubeUrl: 'https://youtu.be/VIDEO_ID', ... },
  { id: 'hyperdoc',      youtubeUrl: 'https://www.youtube.com/shorts/VIDEO_ID', ... }
]
```

Supported inputs: `youtube.com/watch?v=…`, `youtu.be/…`, `youtube.com/shorts/…`, `youtube.com/live/…`, an existing `/embed/…` URL, a bare video ID, a **Google Drive share link** (`https://drive.google.com/file/d/<FILE_ID>/view…`, shared as *Anyone with the link — Viewer*), or any HTTPS URL in `embedUrl` (for example Vimeo). All of them play **inline inside the page** (YouTube through `youtube-nocookie.com`, Google Drive through its `/preview` player). No video files are stored in this repository.

| Host | Works inline? | Notes |
| --- | --- | --- |
| YouTube (Unlisted) | Yes | Recommended: free, adaptive quality, reliable on mobile, no bandwidth quota. Unlisted videos are not listed on your channel or in search. |
| Google Drive | Yes (`/preview`) | Free and private, but heavy traffic can hit Drive's download quota (“too many users have viewed…”) and mobile playback is sometimes less reliable. File must be shared “Anyone with the link”. |
| Vercel / GitHub Pages | Not as a video host | These host the HTML/CSS/JS only. Large video files hit deployment/bandwidth limits and are not transcoded for mobile. |

Until a link is added, an elegant “coming soon” placeholder is shown automatically — visitors never see setup instructions. Pasting a YouTube **or Google Drive** link into `youtubeUrl` is enough; the site converts it automatically to an inline player. The third video (`id: 'hyperdoc'`, “Hyperdoc Presentation”) is required on the homepage and also appears in the Videos branch.

Video scripts for the Video Resume, Project Pitch and Hyperdoc walkthrough live in the same array (and the Project Pitch script backs the copy button).

### Update project links

Repository and live-demo links are empty by default and are never invented. Add real URLs in `js/config.js`:

```js
projectLinks: {
  banking: { repo: 'https://github.com/Abdlatif-nabgha/banking-App-Microservice', demo: '' },
  book:    { repo: 'https://github.com/Abdlatif-nabgha/book-social-network', demo: '' }
}
```

Only `https://` URLs are rendered. When a project has no links yet, it shows a subtle “Repository & demo links coming soon” note instead. Both repositories are already linked in the Personal Projects branch.

### Edit the cover letter (French primary + optional English)

The Cover Letter branch has two complete versions in `js/config.js`:

```js
coverLetter: {
  primary: 'fr',
  fr: { label: 'Français', badge: 'Version principale', subject, greeting, paragraphs: [ … ], closing, signature, contactLine, … },
  en: { label: 'English', badge: 'Optional version', subject, greeting, paragraphs: [ … ], closing, signature, contactLine, … }
}
```

- `coverLetter.primary` decides which version is shown first.
- Each language has its own **copy** button (`data-copy="cover" data-lang="fr|en"`); it copies the full letter, including subject, greeting, paragraphs, closing, signature and contact line.
- To edit the text, change the fields in `fr` (French, personalised for Sofrecom Maroc IA-28) and/or `en` (English translation). Keep claims limited to real experience — the letters deliberately state that there is no prior experience with purchasing or on-call management systems.

### Edit the target job (Sofrecom Maroc IA-28)

The Target Job branch keeps facts and possibilities clearly separated and never invents project details:

1. **Information provided by Sofrecom** — company, program, subject code, official French title, location, duration, starting period, work arrangement and the three technologies explicitly mentioned (Java, Spring AI, Angular). The announcement extract is in `jobAnnouncement.raw` in `js/config.js`.
2. **Relevant existing experience** — evidence from the CV and projects (Java & Spring Boot, Spring AI & MCP, Angular, microservices, PostgreSQL & REST, testing).
3. **Potential contributions to IA-28** — framed as possibilities only, not claims about the actual scope, architecture or deliverables.
4. **Honest fit analysis** — strong / project-proven matches plus areas still being developed, and a bottom line.

The original LinkedIn posting is linked from `jobAnnouncement.url` in `js/config.js` (currently `https://www.linkedin.com/jobs/view/4500023340/`) and rendered as the **View posting on LinkedIn** button in the Target Job branch. To update the official facts, edit `targetJob` in `js/content.js` (`details`, `technologies`, `experience`, `contributions`, `fit`) and `jobAnnouncement.raw` in `js/config.js`. Do not add architecture, responsibilities or deliverables that were not provided.

### Other profile details

In `js/config.js` → `profile`: name, initials, professional title (`Software Engineering Student | Java Backend Developer | AI Integration Enthusiast`), school, location, availability badge, email, phone, GitHub, LinkedIn and optional portfolio URL.

In `js/content.js`: About Me, Education, Technical Skills, Professional Experience, Personal Projects, Languages and Career Goals. The skills list intentionally has no percentages or ratings.

## Interaction and accessibility

- 10 branch buttons in the required order, each with an accessible label and `aria-controls` / `aria-expanded`.
- Animated active node, active curved connector and glow; the profile card and other branches remain available while a panel is open (direct switching between branches works from the map, the tab switcher, Previous/Next and `Alt` + `←`/`→`).
- Desktop: non-modal side panel; the map shrinks and stays clickable. Tablet/mobile (≤ 1080 px): the map becomes a stacked card + branch grid and the panel opens as a modal drawer with backdrop, scroll lock and focus trap.
- Close with the close button, `Esc` or the backdrop; focus returns to the trigger. On the map, `Tab` moves between branches, arrow keys navigate spatially (desktop) or sequentially (stacked), `Enter`/`Space` opens.
- Visible focus rings, semantic landmarks, `role="dialog"` with dynamic `aria-modal`, live-region toasts and status count, skip link, `prefers-reduced-motion` support.
- Copy buttons use the Clipboard API with a `textarea` fallback for older browsers or non-secure contexts.
- The cover letter language tabs support arrow keys, `Home` and `End`.

## Assets and credits

- Fonts: **Bricolage Grotesque** (display), **Instrument Sans** (body) and **JetBrains Mono** (technical labels) — all SIL Open Font License, self-hosted as latin variable WOFF2 files in `public/assets/fonts/`.
- Icons: inline Lucide-style SVG paths (ISC licence shapes), no runtime icon library.
- Everything else is original HTML, CSS and JavaScript written for this Hyperdoc.

## Before publishing — quick checklist

- [ ] `public/assets/profile.jpg` is the photo you want shown.
- [ ] `public/assets/Abdlatif_NABGHA_en.pdf` is the current CV.
- [ ] Cover letter text in `js/config.js` is reviewed and accurate.
- [ ] YouTube URLs are added when the three videos are ready.
- [ ] Real repository / demo URLs are added when public.
- [ ] GitHub Pages source is set to **GitHub Actions** (or branch deploy) and the live URL is tested on desktop and mobile.
