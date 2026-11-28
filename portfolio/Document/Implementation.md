# Portfolio Website — Plan per Phase

Base: `portfolio-briefing.md`. Sundin ang order. Tapusin muna ang isang phase (Done when) bago lumipat.

---

## Phase 1: Content Prep
**Goal:** Kumpleto ang lahat ng content bago mag-code, para hindi ka titigil sa gitna ng build.

**Steps:**
1. Gumawa ng folders sa `src/` (`src/data/`, `src/components/`, `src/pages/`) at gamitin ang `public/` para sa images.
2. Isulat ang **Home intro**: pangalan, role, at 1-2 lines lang.
3. Isulat ang **About me**: 2-3 short paragraphs (background, ano ang ginagawa mo ngayon, goal mo).
4. Para sa bawat isa ng **5 projects**, ihanda ang: name, 1 screenshot (16:9), description (1-2 sentences), tech stack list, live link, GitHub link.
5. Ihanda ang **Experience** at **Education**: title, lugar, petsa, maikling description.
6. Pumili ng **picture mo** para sa Home (malinaw, maayos ang liwanag).
7. Ilista ang **soft skills** mo (TBD sa briefing).
8. Ilista ang **social links**: GitHub, LinkedIn, email.

**Done when:** Nasa `src/data/` na ang lahat ng text at nasa `public/` na ang mga images.

---

## Phase 2: Setup
**Goal:** Gumagana ang blangkong project na may Tailwind, fonts, at color tokens.

**Steps:**
1. Gumawa ng Vite + React project (`npm create vite@latest portfolio`, piliin ang React).
2. I-install ang Tailwind CSS at sundin ang current Vite setup sa Tailwind docs.
3. I-install ang React Router at GSAP (`npm install gsap`). Sundin ang current docs ng React Router para sa setup.
4. Sa `index.html`, i-add ang Google Fonts: **Bricolage Grotesque**, **DM Sans**, **JetBrains Mono**.
5. Sa `src/index.css`, ilagay ang **color tokens** (background, surface, text, muted, border, accent) para sa light at dark, galing sa Section 11 ng briefing.
6. I-set up ang Tailwind para class-based ang dark mode (`.dark` class sa `<html>`). Tingnan ang Tailwind docs para sa tamang syntax ng version mo.
7. Gawin ang folders: `src/components/`, `src/pages/`, `src/data/`.
8. Gawin ang data files na may placeholder: `profile.js`, `projects.js`, `skills.js`, `experience.js`.
9. I-run ang `npm run dev` at siguraduhing walang error.

**Done when:** Bumubukas ang dev server, tama ang fonts, at nagbabago ang kulay kapag nilagyan mo ng `.dark` class ang `<html>` nang manu-mano.

---

## Phase 3: Layout Shell
**Goal:** Gumagana ang sidebar at content area, desktop at mobile.

**Steps:**
1. Sa `App.jsx`, gawin ang layout: sidebar sa kaliwa at content area sa kanan.
2. Gumawa ng `components/Sidebar.jsx`: pangalan/logo sa taas, nav links sa gitna, socials sa baba.
3. I-setup ang routes para sa 6 pages (Home, About, Skills, Projects, Experience, Contact) gamit ang React Router.
4. Gumawa ng 6 blangkong page files sa `src/pages/` na may title lang.
5. Gawing links ang nav items at lagyan ng **active state** (para makita kung nasaang page ka).
6. Gawin ang **mobile version**: sa maliit na screen, nagiging top bar na may hamburger menu ang sidebar.
7. Siguraduhing ang content area lang ang nag-i-scroll, at nananatili ang sidebar.

**Done when:** Nakakapag-navigate ka sa 6 pages sa desktop at mobile, at tama ang active state.

---

## Phase 4: Pages
**Goal:** Kumpleto ang laman ng bawat page gamit ang data files.

**Steps:**
1. **Home:** Gumawa ng intro text at picture. Basahin ang laman mula sa `profile.js`.
2. **About me:** Ilagay ang About text mula sa `profile.js`.
3. **Skills:** Punan ang `skills.js` ng 5 categories (Frontend, Frameworks & Libraries, Backend, Database, Tools). Gumawa ng `components/SkillGroup.jsx` na magre-render ng isang category. Idagdag ang soft skills sa baba.
4. **Projects:** Punan ang `projects.js` ng 5 projects. Gumawa ng `components/ProjectCard.jsx` (picture 16:9, name, description, tech stack tags, links). I-map ang array para i-render ang 5 cards sa grid.
5. **Experience:** Punan ang `experience.js`. I-render bilang listahan na may seksyon para sa Education.
6. **Contact:** Email (mailto link) at social links.
7. Siguraduhing walang hardcoded na content sa components. Lahat ay galing sa `src/data/`.

**Done when:** Kumpleto ang laman ng 6 pages at galing lahat sa data files.

---

## Phase 5: Dark/Light Toggle
**Goal:** Napapalitan ang theme at naaalala ang choice.

**Steps:**
1. Gumawa ng `components/ThemeToggle.jsx` at ilagay sa Sidebar.
2. Mag-store ng theme state (`light` o `dark`).
3. Kapag nagbago ang state, i-toggle ang `.dark` class sa `<html>`.
4. I-save ang choice sa `localStorage`, at basahin ito pag nag-load ang site.
5. Para sa unang bisita, gamitin ang theme ng device nila (`prefers-color-scheme`).
6. I-check ang lahat ng 6 pages sa light at dark mode. Ayusin ang kulay na hindi pa nagbabago.

**Done when:** Gumagana ang toggle, naaalala pagkatapos ng refresh, at maganda ang lahat ng pages sa dalawang mode.

---

## Phase 6: GSAP Animations
**Goal:** Subtle lang na animation na nagpapaganda, hindi nakakaistorbo.

**Steps:**
1. Pumili ng **3 lugar lang** para sa animation: page fade-in, Project cards na sunod-sunod lumalabas (stagger), at Home intro.
2. Gamitin ang GSAP para sa fade-in ng content kada page change.
3. Idagdag ang stagger sa Project cards.
4. Maikli lang ang duration (mga 0.3-0.6 segundo).
5. Igalang ang `prefers-reduced-motion`: patayin ang animation para sa users na ayaw nito.
6. I-test na hindi nag-glitch kapag mabilis ang navigation.

**Done when:** Smooth ang 3 animations at walang lag o glitch.

---

## Phase 7: Polish at Deploy
**Goal:** Maayos, mabilis, at live ang site.

**Steps:**
1. **Responsive check:** Subukan sa mobile, tablet, at desktop.
2. **Accessibility check:** Alt text sa lahat ng images, sapat ang contrast ng kulay, gumagana ang keyboard (Tab) sa sidebar at toggle.
3. Lagyan ng tamang `<title>`, favicon, at meta description.
4. I-optimize ang images (liitan ang laki ng screenshots at picture mo).
5. Tingnan ang browser console. Dapat walang errors.
6. I-push sa GitHub.
7. I-deploy sa **Vercel o Netlify** (piliin mo). Dahil may React Router, i-setup ang rewrite para hindi mag-404 ang direct links sa pages.
8. I-test ang live link sa mobile at desktop.
9. Idagdag ang live link sa GitHub repo.

**Done when:** Lahat ng nasa Success Criteria (Section 15 ng briefing) ay checked.

---

## Progress Tracker
| Phase | Focus | Status |
|---|---|---|
| 1 | Content Prep | [ ] |
| 2 | Setup | [ ] |
| 3 | Layout Shell | [ ] |
| 4 | Pages | [ ] |
| 5 | Dark/Light Toggle | [ ] |
| 6 | GSAP Animations | [ ] |
| 7 | Polish at Deploy | [ ] |