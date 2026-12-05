# Ansh Sharma — developer portfolio

A responsive React and JavaScript portfolio with dedicated engineering case studies for ConflictFree, InterviewPilot and Blog Platform. The production build generates HTML for each page, including metadata and readable content before JavaScript loads.

## Run locally

Use Node.js 22.12+ on the 22.x line, or Node.js 24+, and run these commands in this directory.

```sh
npm ci
npm run dev
```

For a production preview:

```sh
npm run build
npm run preview
```

Open the local URL printed by Vite. The build output is in `dist/`. React, React Router, Tailwind CSS, Motion, Geist, Simple Icons and Lucide are bundled locally. The portfolio requires no database, API credentials or third-party runtime services.

## Deploy on Vercel

1. Extract the release ZIP. Its top level contains `package.json`, the editable source, and the prebuilt `dist/` directory. Import the source repository into Vercel and select the directory containing `package.json` as the Root Directory.
2. Use the Vite framework preset, `npm run build` as the build command and `dist` as the output directory. The supplied `vercel.json` sets clean URLs.
3. Deploy and open each route directly, then refresh the page. Vercel serves a separate HTML file for each route and uses `404.html` for unknown paths.

| Route | Content |
| --- | --- |
| `/` | Homepage, selected projects, skills, achievements, education and contact |
| `/projects/conflictfree` | Scheduling, real-time updates and resource allocation |
| `/projects/interviewpilot` | Resume processing, AI analysis and tailored PDF export |
| `/projects/blog-platform` | Server rendering, ownership checks and indexing |

Once the production domain is known, set `profile.links.portfolio` in `src/data/profile.js` to its full HTTPS origin and rebuild. The build adds absolute canonical URLs, absolute social-preview URLs, a sitemap and a sitemap entry in robots.txt. The default social image is `public/images/social-preview.jpg`.

## Update personal information and assets

- Edit identity, contact information, availability, social profiles, education, achievements and technical skill groups in `src/data/profile.js`. The phone link is controlled by `showPhone`, which defaults to false. The downloadable résumé is a separate, original document containing its own contact details.
- Replace `public/resume.pdf` with the intended public résumé. Every CV button downloads that file.
- Replace the three square WebP portraits in `public/images/`, preserving their named pixel sizes. The site chooses the appropriate resolution and applies grayscale with CSS. Update the social card separately if the portrait changes.
- Edit homepage prose and section composition in `src/pages/Home.jsx`, shared navigation and contact links in `src/components/Layout.jsx`, and the design tokens and responsive styles in `src/index.css`.

## Update projects and add authentic screenshots

Project descriptions, metrics, benchmark context, links and conceptual workflows live in `src/data/projects.js`. Keep the local-test qualifier beside each benchmark. The 16 screenshots in `src/data/galleries.js` follow each project's workflow. ConflictFree has eight, InterviewPilot has four, and Blog Platform has four.

1. Save the original-ratio WebP images under `public/images/projects/<project-id>/`. Export a smaller derivative when it improves the mobile download size. Check that interface text stays readable in the full-size version.
2. Order the images by workflow and set `cover: true` on the strongest view. The project card and case-study hero use that view. With no explicit cover, the first image becomes the cover. Connect a new gallery to its project’s `screenshots` field in `src/data/projects.js`.
3. Supply the intrinsic width and height and write alt text describing the visible interface. The optional `srcSet` lists local variants with their actual widths. A slide can have an optional `preview` object with its own `src`, `srcSet`, dimensions and alt text for a closer composition on cards and thumbnails. The viewer always opens the full slide.

Example of the expected data shape, to fill in with a real image:

```js
{
  title: 'Short name for the visible workflow step',
  cover: true,
  src: '/images/projects/<project-id>/<actual-file>.webp',
  srcSet: '/images/projects/<project-id>/<small-file>.webp 720w, /images/projects/<project-id>/<actual-file>.webp 1440w',
  width: 1440,
  height: 900,
  alt: 'Describe what the visitor can see and do in this particular view.',
}
```

The production build verifies the paths, descriptions and dimensions supplied for screenshots and their previews. Selecting a thumbnail opens a full-screen viewer with keyboard focus containment, Escape to close, previous/next controls and swipe navigation. Actual size displays the original pixel dimensions for reading fine interface text. Thumbnail links also open the full image with JavaScript disabled. The public WebP copies mask participant email addresses, the example report ID, contact details in the resume example, and registration input values in the Blog Platform example.

## Content sources

The supplied résumé and portfolio brief agree on dates, achievement claims and local benchmark figures. Source inspection corroborated the major implementation components. The listed timings and test totals come from the supplied project materials.

- [ConflictFree source](https://github.com/anshsharma0503/conflictfree-scheduler) includes its scheduling algorithms, queue service and model definitions. Its published benchmark document covers a different workload from the résumé’s 500-participant local measurement.
- [InterviewPilot source](https://github.com/anshsharma0503/Interview_pilot) includes four authentication and four interview application routes, plus a separate health check.
- [Blog Platform source](https://github.com/anshsharma0503/blog-project) includes the routes, model indexes and ownership checks described in the case study.
