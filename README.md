# Tommy Payuk Allo — Developer Portfolio

A responsive personal portfolio showcasing my journey as a
Full Stack Developer, professional background, technical skills,
and selected software development projects.

Built with React, TypeScript, and Vite, the application combines
a Dynamic Asymmetric Bento layout, reusable components,
responsive image galleries, and viewport-triggered animations.

## Live Website

- **Portfolio:** [Live Website](https://payukallo-portfolio.vercel.app/)
- **Repository:** [GitHub](https://github.com/payukallo/portfolio)
- **Hosting:** Vercel
- **Production branch:** main
- **Architecture:** Static frontend

The portfolio has been published to production.
CSS architecture refactoring, modular project data, and custom
hook extraction have completed production acceptance.

## Featured Projects

| Project | Category | Live Demo | Source Code |
| --- | --- | --- | --- |
| CHILL | Full Stack Development | [Website](https://chill-project-swart.vercel.app/) | [GitHub](https://github.com/payukallo/chill-project) |
| To Do List | Frontend Development | [Website](https://to-do-list-puce-sigma-78.vercel.app/) | [GitHub](https://github.com/payukallo/mission-basic-4) |
| Developer Portfolio | Frontend Development | [Website](https://payukallo-portfolio.vercel.app/) | [GitHub](https://github.com/payukallo/portfolio) |

### CHILL Project

A full-stack movie and series streaming platform featuring:

- User authentication and authorization.
- Movie and series catalog management.
- Administrative functionality.
- Personal watchlists.
- Watch history and playback progress.
- Premium subscriptions and protected playback.
- Backend security and rate limiting.

### To Do List

A responsive task management application featuring:

- Priority-based task organization.
- Persistent browser storage.
- Secure DOM rendering.
- Responsive and accessible interactions.

### Developer Portfolio

A data-driven portfolio featuring:

- Personal profile and professional experience.
- Technical skills and technology showcase.
- Detailed software project case studies.
- Interactive project galleries.
- Engineering architecture documentation.
- Software testing and verification records.

The Developer Portfolio is a self-showcase of this repository,
not an additional independent application or test suite.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based user interface |
| TypeScript | Type-safe application development |
| Vite | Development and production builds |
| React Router | Client-side routing |
| CSS | Responsive styling and animations |
| React Icons | Interface and technology icons |
| Oxlint | Static code analysis |
| Prettier | Source code formatting |
| Playwright Core | Isolated browser regression testing |
| Vercel | Static frontend deployment |

Playwright Core is maintained in an external testing environment
and is not included in the project dependencies.

## Core Features

- Dynamic Asymmetric Bento design system.
- Responsive desktop, tablet, and mobile layouts.
- Expandable mobile navigation.
- Public CV access.
- Education and professional experience sections.
- Reusable project cards and detail pages.
- Responsive WebP image galleries.
- Fullscreen screenshot previews.
- Keyboard and touch-based gallery navigation.
- Scroll Reveal Repeat animations.
- Reduced-motion preference support.
- Contact and editorial footer.
- Accessible Back to Top interaction.
- Configuration-driven SEO metadata.
- Route-specific static HTML generation.
- Environment-aware sitemap and indexing configuration.

## Application Architecture

The application separates route-level pages, reusable
components, application data, layout components, custom hooks,
type definitions, and styling.

    portfolio/
    ├── public/
    │   └── images/
    ├── scripts/
    │   └── generate-seo.mjs
    ├── src/
    │   ├── assets/
    │   │   └── styles/
    │   ├── components/
    │   │   ├── common/
    │   │   ├── contact/
    │   │   ├── home/
    │   │   ├── hooks/
    │   │   ├── projects/
    │   │   └── skills/
    │   ├── data/
    │   │   ├── projects/
    │   │   │   ├── chill.ts
    │   │   │   ├── todo.ts
    │   │   │   ├── portfolio.ts
    │   │   │   └── index.ts
    │   │   └── projects.ts
    │   ├── layouts/
    │   ├── pages/
    │   ├── routes/
    │   ├── types/
    │   └── main.tsx
    ├── package.json
    ├── package-lock.json
    ├── vercel.json
    └── README.md

### Modular Project Data

Project definitions are organized into separate typed modules
under `src/data/projects/`.

| Module | Responsibility |
| --- | --- |
| chill.ts | CHILL project definition |
| todo.ts | To Do List project definition |
| portfolio.ts | Developer Portfolio project definition |
| index.ts | Shared project registry |
| ../projects.ts | Compatibility re-export for existing consumers |

Gallery image definitions remain in their dedicated data files.
The SEO configuration and generation engine remain independent.

### Custom Hooks

| Hook | Responsibility |
| --- | --- |
| useScrollReveal.ts | Viewport-aware reveal animations |
| useProjectGallery.ts | Gallery navigation, fullscreen previews, keyboard and touch interactions |
| useNavbar.ts | Navigation state, section detection, mobile menu and event lifecycle |
| useAnimatedTestCounter.ts | Counter animation, reduced motion, observer and resource cleanup |

The presentation components retain JSX rendering and styling,
while custom hooks manage their associated behavior.

| Component | Before | After |
| --- | ---: | ---: |
| ProjectGallery.tsx | 425 lines | 286 lines |
| Navbar.tsx | 213 lines | 138 lines |
| AnimatedTestCounter.tsx | 162 lines | 33 lines |
| **Total** | **800 lines** | **457 lines** |

Presentation component lines were reduced by 42.88%.
This is a separation-of-concerns improvement, not a claim
that total application source code decreased by 42.88%.

## CSS Architecture

The stylesheet architecture was refactored to improve
maintainability while preserving the existing visual design,
CSS declarations, specificity, and cascade sequence.

### Stylesheet Organization

| Stylesheet | Responsibility |
| --- | --- |
| variables.css | Shared design tokens |
| global.css | Global styles and base configuration |
| layout.css | Main application layout |
| components.css | Reusable component styling |
| platinumSilver.css | Visual theme |
| portfolioRedesign.css | Existing design overrides |
| portfolioOverrides.css | Ordered override entry point |
| portfolioAnimations.css | Animations and scroll reveal |
| bento.css | Shared Bento design system |
| home.css | Homepage base styling |
| home.bento.css | Bento hero overrides |
| navbar.css | Retained navigation styles |
| footer.css | Contact and Back to Top overrides |
| portfolioChrome.css | Editorial navigation and footer |
| about.css | Profile and experience styling |
| about.bento.css | Bento About and Skills overrides |
| skills.css | Technical skills styling |
| projects.css | Project cards and lists |
| projects.bento.css | Bento project overrides |
| projectDetail.css | Project detail styling |
| projectDetail.bento.css | Bento detail overrides |
| projectGallery.css | Gallery and preview styling |
| responsive.css | Shared responsive rules |
| accessibility.css | Shared accessibility rules |
| contact.css | Retained standalone contact styles |

Not every retained stylesheet is independently loaded by
the active application routes.

### Override Cascade

The portfolioOverrides.css entry point preserves the
following ordered stylesheet sequence:

1. portfolioAnimations.css
2. bento.css
3. projects.bento.css
4. home.bento.css
5. about.bento.css
6. projectDetail.bento.css
7. portfolioChrome.css
8. footer.css

The order is intentional and should not be changed without
appropriate cascade and visual regression verification.

### CSS Optimization Results

| Metric | Before | After |
| --- | ---: | ---: |
| Compiled CSS before and after cleanup | 65.12 kB | 59.48 kB |
| Gzip CSS before and after cleanup | 10.21 kB | 9.43 kB |
| Animation stylesheet lines | 2,401 | 704 |
| Stylesheets before and after refactoring | 17 | 25 |
| Temporary CSS fragments | 44 | 0 |

- Unused CSS cleanup removed 430 source lines.
- Compiled CSS was reduced by approximately 8.67%.
- Gzip CSS was reduced by approximately 7.64%.
- The animation stylesheet was reduced by approximately 70.68%.
- Refactoring preserved the post-cleanup compiled CSS size.
- No project dependencies were added.
- No React business logic changes were introduced by CSS refactoring.

The final architecture prioritizes cascade safety over
minimizing the number of source stylesheets.

## Design System

The portfolio uses a Dynamic Asymmetric Bento layout
with consistent design tokens and responsive spacing.

| Property | Configuration |
| --- | --- |
| Page background | #181A1C |
| Navbar and footer background | #282B2E |
| Primary card background | #F5F5F5 |
| Card border radius | 6 px |
| Card padding | 24 px |
| Desktop grid gap | 48 px |
| Tablet grid gap | 32 px |
| Mobile grid gap | 24 px |
| Desktop staggered offset | 32 px |
| Mobile staggered offset | Disabled |

### Navigation

The desktop and mobile navigation order is:

1. Home
2. Projects
3. Contact
4. About
5. View CV

The mobile menu is expandable and retains access to
the CV action.

### Animation System

Scroll Reveal Repeat animations allow supported elements
to animate again after leaving and re-entering the viewport.

| Animation | Duration |
| --- | ---: |
| Slide from left | 700 ms |
| Slide from right | 750 ms |
| Slide upward | 650 ms |
| Scale reveal | 650 ms |
| Mask reveal | 800 ms |
| Blur reveal | 700 ms |
| Fade reveal | 500 ms |

The system supports staggered delays, hover transitions,
responsive motion adjustments, and reduced-motion preferences.

## Application Routes

| Route | Description |
| --- | --- |
| / | Homepage and featured projects |
| /about | Personal and professional background |
| /projects/chill | CHILL Project case study |
| /projects/to-do-list | To Do List case study |
| /projects/portfolio | Developer Portfolio case study |
| Unknown routes | Custom 404 page |

## Testing and Quality Assurance

Latest release verification snapshot: December 10, 2026.

### Cumulative Verification

| Project | Documented Passed Checks |
| --- | ---: |
| CHILL Project | 515 |
| To Do List | 140 |
| Developer Portfolio | 1,200 |
| **Combined total** | **1,855** |

These figures represent cumulative documented passed checks
across development, functional testing, integration testing,
static analysis, security, accessibility, SEO, performance,
and regression verification.

They do not represent an equivalent number of unique
automated test cases.

### Portfolio Verification History

| Milestone | Cumulative Passed Checks |
| --- | ---: |
| Pre-redesign baseline | 852 |
| Final redesign verification | 863 |
| Scroll Reveal Repeat verification | 866 |
| Third project integration | 874 |
| Initial production verification | 892 |
| Unused CSS cleanup | 920 |
| CSS backup and baseline | 924 |
| Design system extraction | 928 |
| Component redistribution | 932 |
| Responsive and accessibility mapping | 935 |
| CSS consolidation | 940 |
| Formatting and import cleanup | 944 |
| Visual regression | 957 |
| Final local verification | 964 |
| Release documentation | 968 |
| Release security review | 973 |
| Previous release acceptance | 1,014 |
| Project data modularization and local commit | 1,041 |
| Gallery hook verification and build | 1,082 |
| Navbar hook verification | 1,117 |
| Animated counter hook verification | 1,151 |
| Combined production build | 1,161 |
| Pre-commit verification | 1,166 |
| Custom hook local commit | 1,172 |
| GitHub publication | 1,180 |
| Production asset verification | 1,188 |
| Final production acceptance | 1,200 |

### Visual Regression

The pre-refactoring and post-refactoring source versions
were rendered using the same Chrome browser environment.

| Scenario | Desktop | Mobile | Tablet |
| --- | --- | --- | --- |
| Homepage | PASS | PASS | PASS |
| About | PASS | PASS | PASS |
| CHILL Project | PASS | PASS | - |
| To Do List | PASS | PASS | - |
| Developer Portfolio | PASS | PASS | - |
| Mobile menu open | - | PASS | - |

| Metric | Result |
| --- | ---: |
| Visual scenarios | 13 |
| Passed | 13 |
| Pixel differences | 0 |
| Review required | 0 |
| Untested scenarios | 0 |

Test conditions:

- Desktop viewport: 1440 x 900 pixels.
- Tablet viewport: 768 x 1024 pixels.
- Mobile viewport: 390 x 844 pixels.
- Device scale factor: 1.
- Browser: Chrome 158.0.8127.107.
- Reduced motion enabled for stable image comparison.
- Decoded screenshot pixels and layout dimensions compared.

### Final Local Verification

| Verification | Result |
| --- | --- |
| Application integrity | PASS |
| Project dependency integrity | PASS |
| Oxlint | PASS |
| TypeScript compilation | PASS |
| Production build | PASS |
| Compiled CSS verification | PASS |
| Git diff validation | PASS |
| **Total** | **7/7 PASS** |

Application integrity verification confirmed that 133
manifest-covered non-CSS files remained unchanged.
The main application entry point changed only its CSS import.

### Initial Production Verification

The initial published deployment completed:

| Verification Group | Passed | Failed |
| --- | ---: | ---: |
| HTTP and routing | 8 | 0 |
| Production SEO | 5 | 0 |
| Browser smoke testing | 5 | 0 |
| **Total** | **18** | **0** |

These results are historical and apply to the initial
verified deployment rather than the latest release.

Initial verified production commit:

    0989ade29a691155749b65fba5b9748c7c5e9670

### Custom Hook Verification

| Verification Group | Gallery | Navbar | Counter |
| --- | ---: | ---: | ---: |
| Logic extraction | 9/9 | 9/9 | 9/9 |
| Static verification | 6/6 | 8/8 | 10/10 |
| Runtime verification | 20/20 | 18/18 | 15/15 |
| Individual production build | 6/6 | - | - |
| Total documented passed checks | 41 | 35 | 34 |

The three hook refactoring workstreams recorded 110 passed
checks, including 53 runtime checks.

Counter observer, media query listener, and animation frame
cleanup were verified after component unmount.
An initial instrumentation mismatch was traced to another
hook sharing the same callback name and corrected without
changing application source code.

### Latest Production Acceptance

| Verification Group | Result |
| --- | --- |
| Combined production build | 10/10 PASS |
| Pre-commit verification | 5/5 PASS |
| Selective staging and local commit | 6/6 PASS |
| GitHub publication | 8/8 PASS |
| Production asset verification | 8/8 PASS |
| Final production smoke testing | 12/12 PASS |
| Observed browser and HTTP resource errors | 0 |

The production smoke test verified all five public routes,
the project catalog, project counters, gallery interaction,
mobile navigation, HTTP 404 handling, SEO metadata,
sitemap, and robots.txt.

Production JavaScript and CSS matched the local build
byte-for-byte and by SHA256.

Verified application release commit:

    4a512fea346390a4416aa5e7aa1cfbe4e1b0bc74

## Production Build

Latest verified local build:

| Property | Result |
| --- | --- |
| Vite version | 8.4.1 |
| Modules transformed | 83 |
| Vite build duration | 264 ms |
| Historical full-project Oxlint files checked | 46 |
| Oxlint rules | 116 |
| Lint warnings | 0 |
| Lint errors | 0 |
| TypeScript compilation | PASS |
| Production build | PASS |
| Static SEO generation | PASS |

### Compiled Asset Sizes

| Asset | Uncompressed | Gzip |
| --- | ---: | ---: |
| JavaScript | 352.55 kB | 113.21 kB |
| CSS | 59.48 kB | 9.44 kB |
| HTML | 1.22 kB | 0.55 kB |
| **Total** | **413.25 kB** | **123.20 kB** |

These totals use rounded asset measurements and exclude
images, additional route-specific HTML, fonts, and other
public resources.

The combined release contained 352,546 bytes of JavaScript
and 59,478 bytes of CSS. JavaScript increased by 0.2987%
relative to the previous production release, while CSS
remained unchanged in size.

Build duration is a local compilation measurement,
not a page loading performance measurement.

## Image Optimization

The portfolio uses responsive WebP assets for its
project galleries.

| Portfolio Gallery Metric | Historical Result |
| --- | ---: |
| Portfolio gallery screenshots | 6 |
| Total project gallery screenshots | 15 |
| Portfolio WebP assets | 30 |
| Original PNG size | 1,358.38 KiB |
| Full-size WebP images | 248.19 KiB |
| Full-size image reduction | 81.73% |
| All Portfolio WebP variants | 622.19 KiB |
| WebP quality | 85 |

Aspect ratios are preserved subject to integer pixel rounding.
No image upscaling is performed.

## Historical Performance Benchmark

The following local mobile benchmarks were recorded before
the visual redesign and are retained as historical evidence.

| Page | Median LCP | Median FCP | Maximum CLS |
| --- | ---: | ---: | ---: |
| Homepage | 1,124 ms | 1,124 ms | 0 |
| CHILL | 1,796 ms | 1,136 ms | 0 |
| To Do List | 1,492 ms | 1,124 ms | 0 |

Benchmark conditions included Chromium mobile emulation,
4x CPU slowdown, controlled network throttling, disabled
browser cache, and three measurements per page.

Current production field performance has not been measured.

## SEO and Deployment

The application uses a shared SEO engine for build-time
and runtime metadata generation.

Supported metadata includes:

- Route-specific page titles and descriptions.
- Canonical URLs.
- Open Graph metadata.
- Twitter Card metadata.
- JSON-LD structured data.
- Static route-specific HTML.
- Environment-aware sitemap and robots.txt.

Production deployment requires SITE_URL to contain
the actual HTTPS portfolio origin.

The latest local build intentionally disabled indexing
and deferred sitemap generation.

The initial production deployment previously passed
SEO verification for five public routes.

The latest verified application release passed SEO checks
for five public routes, including canonical URLs,
Open Graph metadata, unique titles and descriptions,
production sitemap, and robots.txt.

Production indexing is permitted. Actual search engine
indexing has not been independently confirmed.

## Security and Accessibility

The project incorporates:

- Environment file and private key publication exclusions.
- Safe external new-tab link attributes.
- Configuration-driven production SEO.
- Keyboard-accessible interactions.
- Reduced-motion preference support.
- Responsive layouts and gallery navigation.
- Historical pre-publication credential scanning.
- Historical production dependency vulnerability auditing.

Previous security audit results are historical and do not
replace the release-specific review of newly modified files.

## Getting Started

Clone the repository:

    git clone https://github.com/payukallo/portfolio.git
    cd portfolio

Install dependencies:

    npm ci

Start the development server:

    npm run dev

Run static code analysis:

    npm run lint

Check formatting:

    npm run format:check

Format supported source files:

    npm run format

Create a production build:

    npm run build

Preview the production build:

    npm run preview

## Release Status

| Milestone | Status |
| --- | --- |
| Portfolio development | Completed |
| Visual redesign | Completed |
| Third project integration | Completed |
| Initial GitHub publication | Completed |
| Initial production deployment | Completed |
| Initial production verification | Completed |
| Unused CSS cleanup | Completed |
| CSS architecture refactoring | Completed |
| Local visual regression | 13/13 PASS |
| Final local verification | 7/7 PASS |
| Release documentation | Updated |
| Release security review | 5/5 PASS |
| CSS whitespace cleanup | Completed |
| Project data modularization | Completed |
| Custom hook refactoring | Completed |
| Combined production build | 10/10 PASS |
| Latest Git commit and push | Completed |
| Updated production deployment | Asset parity verified |
| Updated production smoke testing | 12/12 PASS |
| Application release acceptance | Completed |

## Verification Scope and Limitations

- Visual regression used simulated browser viewports.
- Screenshot comparison used reduced motion.
- Full active-animation equivalence was not established by
  the latest screenshot suite.
- The final architecture contains 25 source stylesheets.
- Some responsive and accessibility rules remain colocated
  with their component overrides to preserve cascade order.
- Historical performance benchmarks predate the redesign.
- Latest production field performance is not available.
- The application refactoring release completed production
  acceptance with 12/12 passed smoke checks.
- The frozen verification snapshot is 1,200 Portfolio
  checks and 1,855 combined checks. Later documentation
  synchronization checks are excluded from this snapshot.
- The previous production counter was verified at 973.
  This documentation update changes the source snapshot
  to 1,200; deployment verification is performed separately.
- Mobile interactions were tested using browser emulation,
  not physical mobile devices.
- Production asset parity was verified; deployment commit
  metadata was not independently checked in the dashboard.
- Resource cleanup verification covered the instrumented
  counter resources, not all possible application memory leaks.
- Technical SEO readiness does not guarantee search indexing.

## Author

**Tommy Payuk Allo**

Full Stack Developer

- [GitHub](https://github.com/payukallo)
- [LinkedIn](https://www.linkedin.com/in/tommy-payuk-allo-8123b0172/)
