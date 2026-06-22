# SwapMeHome MVP

SwapMeHome is a home move options engine that shows what your current home could turn into. This MVP uses mocked Domain-style data to show the core magic moment:

Current home + mortgage owing + move goal -> realistic cash-out, even-value, safer-suburb, and upgrade paths.

## Run

```bash
pnpm install
pnpm dev
```

## Live Site

GitHub Pages deploys from `main` to:

https://beatviral.github.io/swapmehome/

## Main Routes

- `/` landing and no-signup input experience
- `/preview` no-signup options preview
- `/auth` Supabase Auth placeholder
- `/dashboard` saved report dashboard shell
- `/report/demo-report` full report view
- `/listing/[id]` listing analysis
- `/alerts` alert settings
- `/pricing` monetisation placeholder
- `/legal/disclaimer`, `/legal/privacy`, `/legal/terms`

## Integration Boundary

Mock data lives in `src/lib/mock-data.ts`. Domain API swap-in points are in:

- `src/lib/domain/address.ts`
- `src/lib/domain/priceEstimate.ts`
- `src/lib/domain/listings.ts`
- `src/lib/domain/locations.ts`
- `src/lib/domain/schools.ts`

The API routes already call those wrappers, so real Domain clients can replace the mock implementations without rewriting the UI.
