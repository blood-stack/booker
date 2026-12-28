# Booker routing checks

Use these observations to distinguish the isolated Next app from the public host. Verify a dedicated preview before changing host rewrites. No public routes were changed.

## Host baseline, 2026-12-28

`git ls-remote https://github.com/blood-stack/bloodstack-site.git refs/heads/main` exited 0 at [2cc3f51](https://github.com/blood-stack/bloodstack-site/blob/2cc3f51f9b710d6a0db34a7232b57f160a60c1a3/vercel.json). The static output remains `plans/prototype`. Both vercel.json and style.css match the plan's b3626dd baseline. The full [live CSS](https://bloodstack.dev/style.css) and checked-out source shared SHA-256 `6a2940b700b5f4ae6966740b4e53f159e6cd76699d29fba27d46852594c2b5e5`. Lines 1–9 shared `c2a20830281a2c7a708bc6e2725e7a5b3de632ac9ff9dcfc3c7f482b56c5d7a4`.

For each path below, `curl -q -sS --proto '=https' --max-time 10 --max-filesize 4000000 -o /dev/null -w '%{response_code} %{content_type} %{redirect_url}' https://bloodstack.dev/PATH` exited 0 without following redirects. HTTP errors are recorded as observations.

| Public path | Observed |
| --- | --- |
| `/`, `/style.css` | 200 HTML and CSS |
| `/fonts/hack-regular.woff2`, `/fonts/hack-bold.woff2` | 200 font/woff2 |
| `/bullet`, `/brightwick` | 307 to the same path with a trailing slash |
| `/brightwick/` | 200 HTML |
| `/booker`, `/booker/`, `/booker/pair`, `/booker/api/health`, `/booker-static/_next/probe.js` | 404 |

## Local build

`pnpm --dir web test:browser` tests the built app on loopback. The health route returns 503 and no-store with empty runtime settings. The trailing slash redirects once with 308. Unprefixed `/api/health` returns 404. The first JS chunk in the build manifest returns 200 at `/booker-static/_next/…`. The initial build also returned 308 from `/booker/` to `/booker` and 404 at the destination and `/booker/pair`. No UI routes exist yet.

## Isolated preview, 2026-12-28

The [protected health route](https://booker-2961ul0qu-kevin-mok.vercel.app/booker/api/health) is a CLI preview of the web and fixture files exported from b7cbed4. The project uses Next.js, web as its root and Node 22.x. No Git production integration was enabled. The [first build was canceled](postmortem/2026-12-28-preview.md) before promotion.

Vercel inspect returned target preview and status Ready. Direct unauthenticated access returned 302 to deployment protection. Using Vercel CLI authentication, GET returned 503 with no-store and configured false. Adding a trailing slash returned 308 to the canonical health path. Both /api/health and /booker returned 404. The webpack chunk under /booker-static/_next/static/chunks returned 200 JavaScript. These checks cover the isolated deployment only.

## Remaining approval

G2 stays open. A host preview has yet to forward requests to the isolated HTTPS destination. Preserve the existing host redirects and Brightwick rewrites. Follow [Next multi-zones](https://nextjs.org/docs/app/guides/multi-zones) by mapping `/booker`, `/booker/:path*` and `/booker-static/:path+` without dropping their prefixes. Resolve the actual HTTPS origin before writing static JSON. Confirm OAuth callbacks, cookies, manifest, service worker scope, sibling scripts, fonts and chunk paths through the preview host. Check slash behavior without redirect loops. The separate site change needs review before promotion.
