# Portfolio Website — Briefing

## 1. Problem / Context
Kailangan ko ng portfolio website para makita ng recruiters at employers ang details, skills, at projects ko bilang web developer. Main goal ko ay makakuha ng trabaho bilang developer.

## 2. Goal
Isang modern, malinis na portfolio na may admin-panel style layout (sidebar sa kaliwa, content sa kanan), may dark/light mode, at hindi mukhang "AI slop".

## 3. Roles
- **Visitor** (recruiter/employer): nagbabasa at nagba-browse lang.
- **Owner (ako)**: ako lang ang nag-eedit, through code. Walang login at walang admin side.

## 4. Features
- Sidebar navigation (Home, About me, Skills, Projects, Experience, Contact)
- Socials links sa baba ng sidebar (GitHub, LinkedIn, etc.)
- Dark/light mode toggle (naka-save ang choice)
- 5 project cards
- Skills na naka-category (tech skills at soft skills)
- Experience na may Education
- Contact links at mailto
- Responsive (sa mobile, top bar + hamburger menu)
- Subtle animations (GSAP)

## 5. Tech Stack (para sa pag-build ng portfolio mismo)
Ito ang gagamitin sa pag-build ng site. Ang buong listahan ng tech skills ko ay nasa Section 7 at Section 10.

- **Build:** Vite
- **UI:** React
- **Styling:** Tailwind CSS
- **Animation:** GSAP
- **Deploy:** Vercel o Netlify (TBD)

## 6. Pages
| Page | Laman |
|---|---|
| Home | Maliit na intro (pangalan, role, 1-2 lines) at picture ko |
| About me | Kwento, background, at goal ko |
| Skills | Tech skills (naka-category) at soft skills |
| Projects | 5 project cards |
| Experience | Work/experience at Education |
| Contact | Email at contact links |

## 7. Data Needed
- **Personal:** pangalan, role, intro text, picture, About text, email, social links
- **Projects (x5):** name, picture/screenshot, description, tech stack, live link, GitHub link
- **Tech skills (as of now):** HTML5, CSS3, JavaScript, React, Tailwind, Vite, GSAP, Bootstrap, daisyUI, PHP, Node.js, Express.js, MySQL Workbench, Oracle, phpMyAdmin (naka-category sa Section 10)
- **Soft skills:** TBD
- **Experience/Education:** title, lugar, petsa, maikling description

## 8. Data Relationships
- Static data lang (JS objects/JSON files), walang database.
- Bawat project ay may **array ng tech stack tags**.
- Bawat skill ay may **category** (Frontend, Frameworks & Libraries, Backend, Database, Tools).

## 9. Flow
**Visitor flow:**
1. Pumasok sa site, Home ang unang makikita.
2. Gamit ang sidebar, pupunta sa About, Skills, Projects, Experience, o Contact.
3. Pwede niyang palitan ang dark/light mode kahit kailan.
4. Sa Contact o socials, magko-contact o titingin ng profile ko.

**Admin flow:** Wala. Edit ng data files at code lang ang gagawin ko.

## 10. Skills Categories
| Category | Skills |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, GSAP |
| Frameworks & Libraries | React, Tailwind, Bootstrap, daisyUI |
| Backend | PHP, Node.js, Express.js |
| Database | MySQL, Oracle |
| Tools | Vite, MySQL Workbench, phpMyAdmin |

Note: Ang phpMyAdmin at MySQL Workbench ay GUI tools para sa MySQL, hindi sila database.

## 11. Design Direction
**Fonts** (Google Fonts):
- Titles: Bricolage Grotesque
- Subtext/body: DM Sans
- Tech tags at labels: JetBrains Mono

**Colors:**
| | Light | Dark |
|---|---|---|
| Background | `#FAFAF9` | `#0C0C0C` |
| Surface (cards) | `#FFFFFF` | `#151515` |
| Text | `#111111` | `#F2F2F0` |
| Muted text | `#6B6B6B` | `#8A8A85` |
| Border | `#E5E5E3` | `#262626` |
| Accent | `#F2561D` | `#F2561D` |

**Project card layout:** Picture (16:9), project name, description (1-2 sentences), tech stack tags, links (Live demo at GitHub). Grid sa desktop, isang column sa mobile.

## 12. Folder Structure
```
portfolio/
├── public/            # picture ko, project screenshots, favicon
├── src/
│   ├── components/    # Sidebar, ThemeToggle, ProjectCard, SkillGroup, etc.
│   ├── pages/         # Home, About, Skills, Projects, Experience, Contact
│   ├── data/          # projects.js, skills.js, experience.js, profile.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css      # Tailwind + color tokens
└── index.html
```

## 13. Out of Scope
- Resume/CV download button (pwede mamaya)
- Backend o database
- Contact form (links at mailto lang muna)
- Blog
- Login o admin panel

## 14. Rules
- Isang accent color lang.
- Bawal ang purple/blue gradient, glassmorphism sa lahat, at emoji bilang icons.
- Totoong screenshots ng projects ko ang gagamitin.
- Subtle lang ang animation.
- Lahat ng content ay galing sa `src/data/`, hindi hardcoded sa components.
- Dapat gumana at maganda sa light at dark mode.

## 15. Success Criteria (Done When)
- [ ] Gumagana ang lahat ng 6 sections sa sidebar
- [ ] Nasa Projects ang 5 project cards na kumpleto ang laman
- [ ] Gumagana ang dark/light toggle at naaalala ang choice
- [ ] Responsive sa mobile, tablet, at desktop
- [ ] Naka-deploy at may live link
- [ ] Walang console errors

## 16. Build Order / Phases
1. **Content prep:** projects (screenshots, description, stack, links), About text, picture
2. **Setup:** Vite + React + Tailwind, fonts, color tokens, dark mode setup
3. **Layout shell:** Sidebar + content area, kasama ang mobile version
4. **Pages:** Home, About, Skills, Projects, Experience, Contact
5. **Dark/light toggle:** buong site, naka-save ang choice
6. **GSAP:** subtle page transitions at fade-ins
7. **Polish at deploy:** responsive check, accessibility check, deploy

## 17. Glossary
| Term | Ibig sabihin |
|---|---|
| Sidebar | Menu sa kaliwang gilid na may links |
| Design tokens | Mga naka-name na values (colors, fonts) para consistent |
| Dark/light mode | Dalawang color theme na pwedeng palitan ng visitor |
| Responsive | Maganda tingnan sa kahit anong laki ng screen |
| GUI tool | Tool na may visual interface (hindi puro commands) |
| Deploy | I-publish ang site para mabuksan online |