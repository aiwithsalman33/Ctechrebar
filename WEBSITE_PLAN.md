# CTech Rebar: Website Plan (v2)

Based on all 4 files in the client's Drive folder, the company's old website, a teardown of the competitor, and 9 reference sites (the 7 most useful are listed).
Items marked **[CONFIRM]** need a yes from the client before they go live.

**Build status:** the full multi-page site is in `site/` (27 pages): home, projects and 15 case studies, services and 4 service pages, DORME, how we work, company, get a quote, contact. It uses 19 of the client's own pictures, 18 of them enlarged 4x on our own machine. Still open: a form that uploads files, a delivery map, a content editor, testing on real phones, and going live.

**Client to confirm before launch:** 3D modelling is still offered (it comes from their 2009 site); what each of the four checks covers; the FAQ answers; permission to publish the project pictures and names.

**Client answers, 15 Dec 2026:** show whatever can be shown; the listed numbers are correct; we may rework the logo; no DORME screenshots, sample drawings, extra photos or video exist, so we create our own visuals and label them as illustrations.

**Client changes, 19 Dec 2026 (done):** "Send drawings" is now "Get a quote" everywhere. Headline figures are 20+ years in service, 200,000+ sheets detailed, 2 million+ tonnes of BBS produced. The projects page has no photo/tonnage switch, and shows "Recent projects" (towers and villas), then "Looking back over the past 20 years" with years on every project.

**Client's "4 checking levels" notes, 22 Dec 2026 (done):** the four-checks drawing on How we work is now the client's continuous beam (RC column, existing structure at the end); the bar-count table is gone and the ticks stay. 1 software: doubled link highlighted. 2 detailer: laps move to the right zones and an 11.5 m bar becomes 12 m. 3 is renamed "The checking engineer", same text, no example, with the highlight stepping lap to lap. 4 team leader: new text about interfaces with neighbouring pours, the existing structure and client requirements, no example, drawing washed yellow with an APPROVED stamp.

**Drawings page, 23 Dec 2026 (done):** the client sent 12 real shop drawings (client-assets/sample) and asked for a separate page. New page /drawings ("Drawings" in the nav, "Our drawings, sheet by sheet." as the heading): sheets grouped by element in build order, filter chips, and a full-screen viewer that zooms in to read bar marks. Images are rendered from the PDFs to /public/drawings (5.3 MB in total). The word "sample" is not used anywhere on the site: older captions now read "Beam B1, for illustration only" and "Joint shown for illustration". **[CONFIRM]** the client has permission to publish these sheets: the title blocks name the employers, consultants and contractors, and the SeaWorld sheets carry a proprietary-information notice.

**Client's updated project list, 19 Dec 2026 (done):** Dubai International Airport added with its photo and page (2008). Years added: Al Wakrah 2014–2016, Doha Metro 2014–2016, The Dubai Mall 2006. Jumeirah Gate Towers and West Kowloon are missing from the updated list but confirmed to stay on the site. Still to ask: the years CTech worked on West Kowloon; until then it shows the public opening year (2018).

---

## 1. The client

**C Tech Rebar Solutions FZE**, Ras Al Khaimah, UAE, with an India operation. Founder and head: **Ajith Kumar**, a structural engineer and former project manager in the UAE.

**What they do:** rebar shop drawings and bar bending schedules (BBS) for main contractors. They do **not** list structural steel detailing, so the site should not offer it.

### What makes them different

| Strength | What the client says |
|---|---|
| Own software | **DORME**, a rebar detailing tool built by their R&D team |
| Less steel waste | Avoids unnecessary laps, over-long cuts and duplicate bars |
| Checking | Software self-check plus 3 levels of human checking |
| Flexibility | Teams resize with the programme. Normal modifications are free where possible |
| Early warnings | Flags drawing discrepancies and proposes alternatives |
| Experience | Team leaders have 15+ years each |

### Projects the client can show

| Project | Place | Rebar | Drawings | Years |
|---|---|---|---|---|
| Al Wakrah Bypass Road (about 20 bridges) | Qatar | 80,000 MT | 5,000+ A1 | not given |
| One Za'abeel | Dubai | 40,000 MT | 2,500 A1 | 2017-2019 |
| SeaWorld Abu Dhabi | Abu Dhabi | 40,000 MT | 2,100 A1 | 2019-2021 |
| Regional Mall, Dubai Hills | Dubai | 30,000 MT | 1,800 A1 | 2017-2018 |
| Sabah Al-Salem University City | Kuwait | 21,000 MT | not given | 2016-2018 |
| Jumeirah Gate Towers | Dubai | 15,000 MT | not given | 2017-2018 |
| Crescent Hotel, Palm Jumeirah | Dubai | 8,000 MT | not given | 2016-2017 |
| Grande, Downtown (Emaar) | Dubai | not given | 3,000 A1 | 2020 |
| Museum of the Future | Dubai | not given | 550 | 2017-2018 |
| North Gate Mall | Qatar | not given | about 2,100 | 2011-2013 |

Also listed: Dubai Mall, Dubai International Airport, Abu Dhabi Airport Midfield Terminal, Al Mafraq Hospital, Doha Metro (Al Sadd), and West Kowloon Terminus in Hong Kong.

**Headline number (replaced by the client's own totals on 19 Dec 2026, see top):** the seven projects with a stated tonnage add up to **234,000 tonnes of rebar**, using 40,000 for SeaWorld. Seven projects with a stated count add up to **17,000+ drawings**. The competitor has nothing close to this.

### What the Drive folder gives us to work with

| Asset | Reality |
|---|---|
| Logo | One 1280px JPG on white. It needs a clean vector redraw |
| Project images | Mostly about 280px wide. The largest is 1037px. **Too small for a premium site** |
| Image rights | Most look like developer renders. One carries an MTR watermark |
| Site photos | One: a raft pour, 630px wide |
| Video | **None in the folder** |
| Drawings and BBS samples | None |
| Team photos, testimonials, certificates | None |

Their main domain, ctechrebar.com, is parked with no website. An older site is live at [ctechabudhabi.com](https://www.ctechabudhabi.com/), dated 2009.

---

## 2. Competitor teardown: solidrebarengg.com

Checked 15 Dec 2026 in desktop and mobile Chrome. The contact page blocked automated access, so it was not reviewed.

### Pages and flow

| Page | What is on it |
|---|---|
| Home | 3-slide hero, welcome text, 4-step process, 3 service blocks, reviews over video, footer |
| About | Company text, 3 number counters, "Why us", QA/QC note |
| Services | Text blocks and a list of outputs |
| Rebar Estimate | Text and 21 project types |
| Rebar Detailing | Text and 10 structure types |
| Steel Detailing | The strongest page: outputs, file formats, team experience |
| Gallery | 25 drawing images in a grid, no project names or filters |
| Price List | No prices. It is an enquiry form beside a "BEST PRICE" clip-art tag |
| Contact | Not reviewed |

### Every animation they use

| Animation | Where | How it is built |
|---|---|---|
| Spinner preloader, about 1.7s fade | All pages | jQuery fadeOut |
| Fading hero slider with dots | Home | Owl Carousel |
| Fade, flip and zoom on scroll | All inner sections | AOS library |
| Number counters | About | CounterUp |
| Testimonial slider | Home | Owl Carousel |
| Looping background video | Home reviews | HTML video |
| Header change after 100px, back-to-top progress ring | All pages | jQuery |

These are all stock template effects. None of them explains what the company does.

### Where they are weak

- **Speed.** Three home page loads took 45 to 76 seconds and moved about 14.3 MB. Main content appeared after 9 to 33 seconds. (Measured from one connection, so treat it as indicative.)
- **Mobile.** The home page is wider than the phone screen: 508px of content on a 390px screen.
- **Search.** No page has a meta description, and the pages checked share the title "Solid Rebar".
- **Trust.** Home claims 1000+ rebar and 50+ steel projects. About claims 1500 completed projects. There are no named projects.
- **Polish.** Typos such as "Planing" and "any lake of coordination", a cartoon construction background, a missing image, and social icons that link nowhere.
- **Conversion.** No phone number on the pages checked, there is no file upload for drawings, and the quote form is hidden under "Price List".

### What they do well, and we should match

- Clear standards coverage: ACI, CRSI, BS, EC2, AASHTO, AISC, CISC, AS.
- Named software: RebarCAD, CADS RC, SDS2, Tekla.
- A specific list of deliverables and file formats. Buyers look for this.

---

## 3. References

All were opened and scrolled except Hanwha Ocean, which did not finish loading in the test browser.

| Site | Recognition | What to take from it |
|---|---|---|
| [Enerblock](https://enerblock.net/en/) | Awwwards Site of the Day, 16 May 2026 | **Closest to our target.** Rotating wireframe building, drawing title-block details, block-wipe headlines, stacking service rows, oversized footer wordmark |
| [Fluid Glass](https://fluid.glass/) | Awwwards Site of the Day, 30 Mar 2026 | Calm luxury pacing, floating bottom menu, project list with image previews |
| [Edelstahlschlosserei](https://edelstahlschlosserei.de/) | Framer gallery feature | Dark studio-lit metal hero, 3D project cloud on scroll, pinned year-by-year company timeline |
| [OSE Engineering](https://www.ose-engineering.fr/en) | Awwwards Honorable Mention, 12 Mar 2026 | Typed headlines, coordinates that follow the cursor, technical monospace labels |
| [ODS Engineering](https://odseng.com/) | Vega Awards Gold, 2025 | Interactive map that opens case studies by country |
| [Hanwha Ocean LNGC](https://www.hanwhaocean.com/en/whatwedo/3dlngc/) | Listed on Awwwards inspiration | Scroll-driven 3D product showroom (code confirmed, visuals not seen) |
| [Strand](https://www.strand-co.com/) | Direct industry rival, US | **The content benchmark.** Projects show tonnage and drawing counts, e.g. 10,241 tons and 624 reinforcement drawings |

**The opening:** Strand has the proof but an ordinary design. Solid Rebar has neither. The award winners have the design, but none of them sells detailing. CTech has landmark projects that its competitor cannot match. The site's job is to make that visible.

---

## 4. Creative concept: "The steel inside the skyline"

Everyone knows these buildings by their skin. CTech drew what holds them up, and nobody sees it. **The website lets people see it.**

**The thread is one bar.** The CTech logo is already a bent rebar. On the site, a single bar is drawn, bent into the logo, joins a cage, and becomes a tower. Bar shapes then run through the whole design as the menu icon, dividers, progress bar and page transitions.

**Draft hero copy**
> # The steel inside the skyline.
> Rebar shop drawings and bar bending schedules for the Gulf's largest structures. Since 2006.
> **[Get a quote]** **[See the projects]**

**Drop the old tagline** "Highest quality BBS for lowest price". It makes a company with this portfolio look cheap. Lead with savings instead: less steel wasted, fewer site queries.

### Visual direction

| Element | Direction |
|---|---|
| Steel world | X-ray film blue `#121A36`, taken from the logo's blue |
| City world | Gulf haze `#D9E2EA` and concrete white `#F1F4F6` |
| Accent | Rust `#A8462E`, sampled from the logo, with a hotter `#FF7A45` for buttons and glowing bars |
| Support | Steel blue `#485784`, also from the logo, for drawing lines and data |
| Type | Archivo, one family, set slightly wide to echo the logo lettering (free licence) |
| Layout | Visible grid with lettered bubbles, like a drawing sheet |
| Imagery | Studio-lit 3D rebar, licensed landmark photography, real drawings |

**Avoid:** stock hard-hat photos, cartoon cranes, icon circles, carousels, and fade-up on everything.

---

## 5. Sitemap

```
Home
├── Projects
│   └── Case study (one template, 8 to 10 at launch)
├── Services
│   ├── Rebar Shop Drawings
│   ├── Bar Bending Schedules
│   ├── Steel Optimisation
│   └── 3D Modelling and As-Built Drawings   [CONFIRM still offered]
├── DORME         (the software gets its own page)
├── Company       (founder story, team, how we check, offices)
└── Get a Quote   (button on every page, plus WhatsApp)
```

---

## 6. Home page, section by section

| # | Section | What the visitor sees | Motion |
|---|---|---|---|
| 1 | Hero | A single lit bar bends into the CTech mark behind the headline | M1, M2, M3 |
| 2 | Proof strip | 20+ years. 200,000+ sheets. 2 million+ tonnes of BBS | M4 |
| 3 | **Steel inside the skyline** | A tower's skin dissolves to show the cage inside. Scrolling moves through four project types: tower, mall, bridge, icon | M5 |
| 4 | What we deliver | Bars lift off a shop drawing and file themselves into a schedule | M6 |
| 5 | Less waste | Bars are cut from stock lengths two ways, and the offcuts pile up or shrink | M7 |
| 6 | Four checks | A drawing passes four gates. One bar is caught, turns red and is fixed | M8 |
| 7 | Selected projects | Large project list with tonnage and sheet counts | M9 |
| 8 | DORME | The software introduced as a product, dark section | M10 |
| 9 | Where we have built | Map: UAE, Qatar, Kuwait, UK, Hong Kong | M11 |
| 10 | Founder | Ajith Kumar's portrait and a short quote **[CONFIRM]** | M3 |
| 11 | Get a quote | Upload prompt, WhatsApp, oversized rebar wordmark | M12 |

### Other pages

- **Case study:** tonnage, sheets, scope, consultant and contractor as a drawing title block. Then the challenge, what CTech did, images, and the next project.
- **DORME:** what it checks, how it speeds up BBS, sample output, request a demo.
- **Services:** what you receive, file formats, codes followed, sample sheet to zoom into, FAQ.
- **Company:** founder story, timeline from 2006, the checking system, UAE and India offices.
- **Get a Quote:** project type, deadline, file upload, contact details. Confidentiality note beside the upload box.

---

## 7. Animation list

**Priority:** A = carries the premium feel, B = strong support, C = finishing detail.

| ID | Animation | What happens | Built with | On mobile | Priority |
|---|---|---|---|---|---|
| M1 | **The bend** | A straight ribbed bar slides in and bends into the logo. First visit only, under 2.5s, can be skipped | Three.js, bend shader | Pre-rendered video | A |
| M2 | Live bar | After the bend, light rolls along the ribs as the cursor moves | Three.js | Slow automatic light | A |
| M3 | Headline reveal | Lines rise from behind a mask as a thin bar sweeps past | GSAP SplitText | Same | A |
| M4 | Tonnage roll | Digits roll once while a bar stretches to length | GSAP | Same | C |
| M5 | **X-ray skyline** | Pinned for about 4 screens. A scan line crosses the building, skin fades, the cage glows | Three.js, ScrollTrigger | Pre-rendered frames | A |
| M6 | **Drawing to schedule** | Bars peel off the sheet, straighten, and land in table rows. Weights total up | SVG, GSAP Flip | Shorter version | A |
| M7 | Cut and compare | Drag a slider from "normal" to "optimised" and watch the offcuts shrink. Labelled as an illustration | SVG, GSAP | Touch slider | A |
| M8 | Four gates | The drawing moves sideways through each check | ScrollTrigger | Vertical steps | B |
| M9 | Project hover | Image follows the cursor. Holding the mouse shows the x-ray. Click expands into the case study | WebGL, GSAP Flip | Tap to expand | A |
| M10 | DORME screen | Interface builds itself in lines, then fills with real data | SVG or screen recording | Video | B |
| M11 | Delivery map | Lines draw from the UAE to each country and open its projects | SVG | Static map and list | B |
| M12 | Footer lift | The page lifts to show a wordmark made of rebar mesh | ScrollTrigger | Static | B |
| M13 | **Page transition** | A bar shoots across, bends into a shape code, and opens the next page | GSAP, View Transitions API | Quick wipe | A |
| M14 | Menu icon | A straight bar bends into an X | SVG | Same | C |
| M15 | Scroll progress | A bar at the page edge is cut to length as you read | CSS, GSAP | Off | C |
| M16 | Title-block cursor | Small label that changes to View, Drag or X-ray | GSAP | Off | C |
| M17 | Smooth scroll | Gentle weighted scrolling | Lenis | Native scroll | B |
| M18 | Sheet viewer | Deep zoom into a drawing. Hover a bar mark to highlight its schedule row | Tiled image viewer | Pinch zoom | B |

### Motion rules

- One big moment per screen.
- Entrances 0.6 to 1.0s, hovers 0.2 to 0.3s, one shared easing curve.
- Text can be read without waiting for an animation.
- Visitors with "reduce motion" on get a complete, still version.

**If scope is cut, protect M1, M3, M5, M6 and M13.**

**Accuracy:** the cages in M5 are illustrations, not the real reinforcement of any named building. The page must say so.

---

## 8. Technology

| Need | Choice | Reason |
|---|---|---|
| Framework | Next.js and TypeScript | Fast, strong for search |
| 3D | Three.js, with the structures generated in code | Standard at this level |
| Animation | GSAP: ScrollTrigger, SplitText, Flip | [Free, including commercial use](https://webflow.com/blog/gsap-becomes-free) |
| Smooth scroll | Lenis | Used on 5 of the 9 reference sites |
| Content editing | Sanity | The client can add projects without a developer |
| Drawing upload | Private file storage and email alert | Contractor drawings are confidential |
| Hosting | Vercel, with the client's existing domain | Fast in the Gulf and UK |

| Target | Ours | Solid Rebar |
|---|---|---|
| Main content visible | Under 2.5s on mobile 4G | 9 to 33s on desktop |
| First load size | Under 2 MB, 3D loaded afterwards | About 14.3 MB |
| Animation | 60 fps on laptops, 30+ on mid-range phones | Not measured |
| Accessibility | WCAG 2.2 AA | Not audited |

**Search focus:** rebar detailing Dubai, rebar detailing UAE, bar bending schedule services, rebar shop drawings Qatar. Each service and project gets its own page.

---

## 9. Facts to settle before anything is published

| Issue | Detail | Suggested handling |
|---|---|---|
| SeaWorld tonnage | 40,000 in the project list, 50,000 in the company profile | Using 40,000, which both project lists give |
| SeaWorld contractor | Profile says the work was for ALEC. [ENR](https://enr.com/articles/60044-award-of-merit-sports-entertainment-seaworld-abu-dhabi) lists ALEC as general contractor | Safe to pair once the client agrees |
| Grande drawings | 1,500 in the PDF, 3,000 in the Word file | Using 3,000. The PDF was written in 2021 while the job was ongoing; the Word file is newer |
| Grande height | Client says 80 levels plus 4 basements. [CTBUH](https://www.skyscrapercenter.com/building/grande-signature-residences/34220) lists 72 floors | Leave out the floor count |
| "2nd largest area after Burj Khalifa" | No source found | Do not publish |
| "Since 2006 in Dubai" | The old site says the firm started in **India** in 2006. The current address is Ras Al Khaimah | Use "Since 2006" only |
| "One of the largest", "error free" | Cannot be proven | Replace with numbers and the checking process |
| "Private & Confidential" | Printed on the project document pages | Get written approval for each project |
| Qatar Armed Forces buildings | In the 2021 PDF, removed from the newer Word file | **Do not publish** |
| UK projects (Wembley, Canary Wharf) | In the PDF, removed from the Word file | Ask why before using them |
| Spelling | "Future Museum", "Sheikh Saeed Road", "Burj Khaleefa" | Museum of the Future, Sheikh Zayed Road, Burj Khalifa |

---

## 10. Needed from the client

**Blocks the design**
1. Original logo file, or approval for us to redraw it. Also confirm the rust and blue version replaces the purple one.
2. Written list of projects they are allowed to show.
3. Answers to the tonnage and drawing-count conflicts above.

**Blocks the launch**
1. DORME screenshots or a screen recording, and what it does.
2. 2 or 3 shop drawings and a BBS cleared for public use.
3. Design codes they work to (BS 8666, ACI or others). Their files do not say.
4. Founder portrait, team size today (the 2009 site says 60+ detailers), and office addresses.
5. Who receives enquiries, and access to the domain.

**Budget for this separately**
- Licensed photography of the landmarks, and a check on commercial use of their images.
- One professional photo and video day with the team and, if possible, a live site.

---

## 11. Build order

1. **Confirm facts and image rights** with the client.
2. **Design direction:** logo redraw, hero, x-ray section and one case study, for approval.
3. **Prototype M1 and M5** on a real phone. This is the riskiest work, so it comes before the rest.
4. **Design all pages,** desktop and mobile.
5. **Build** pages and content editing first, then motion.
6. **Polish:** speed, accessibility, device testing, search setup.
7. **Launch** on ctechrebar.com and redirect the old site.

| Risk | Plan |
|---|---|
| Client images are too small | Lead with 3D and drawings. License photos for the main landmarks |
| A contractor objects to being named | Publish only projects approved in writing |
| 3D is slow on phones | Pre-rendered versions, proven in step 3 |
| AI-made images mistaken for real work | Never use generated images to show a real project or site |
