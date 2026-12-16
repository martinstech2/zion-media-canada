# Zion Media Canada

A pre-rendered React and TypeScript site for the proposed Calgary service offering. Vite bundles the client and a small build script emits the HTML, social metadata, robots.txt, sitemap and 404 page. The project needs no database.

## Development

Use Node 24 or a compatible newer runtime. Install with `npm ci`, then run `npm run dev`. Run `npm run lint`, `npm test` and `npm run build`. Use `npm run preview` to check the resulting `dist` folder locally.

The Vercel project is linked to `martinstech2/zion-media-canada`. Branch previews are noindex. A responsive test page at `/viewports.html` is included in preview builds only. It renders a test copy of the site in a resizable frame, with on-demand axe-core accessibility checks. The public page never loads the audit library. The main branch is reserved for production. No custom domain is assumed. Set `SITE_URL` to the verified HTTPS origin when connecting one, then rebuild to regenerate canonical, sharing and sitemap URLs.

## Enquiries

The form validates a project brief and downloads a UTF-8 text file in the browser. There is no mail integration, analytics capture, browser storage or remote form submission. Reloading clears unsaved edits.

To accept online enquiries, confirm the recipient inbox and verified sending domain. Connect an approved mail provider or CRM using a same-origin server endpoint, for example `/api/enquiries`. Put its credential, sender and recipient in server-only Vercel environment variables. No environment variable by itself enables sending. Never put credentials in client code or a Vite public variable.

Reuse the rules in `src/brief.ts` on the server with payload type and length limits, rate limiting and spam protection. Update `Contact.tsx` with explicit submission, pending, error and accepted states. Keep the draft on failure. Only show success on confirmed provider acceptance. Establish a privacy notice and retention practices for the actual data flow before launch. Test delivery to the approved inbox.

## Demo and photography

`src/library.ts` contains three local examples and deterministic text search. No AI or production library is connected. All photographs are self-hosted and have separate sources, listed in [PHOTOGRAPHY.md](PHOTOGRAPHY.md).

## Review checklist

Check the four service links and accordion panels, both navigation modes, keyboard dismissal, image controls, library filters and excerpts, contact preselection, error messages, local download and the India link. Check both desktop and mobile widths, reduced motion, image loading and the browser console. Confirm that preview testing has not changed production.
