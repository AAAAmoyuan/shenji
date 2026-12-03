# Tasks

- [x] 1. Add `AboutLocationConfig` interface to `src/lib/content.ts` and add `location` field to `AboutPageConfig`
- [x] 2. Create URL helper: `buildAmapMarkerUrl(lat, lng, name)` in content.ts or new util
- [x] 3. Create `src/components/about/CompanyLocation.astro` component with schematic SVG map card + address + cross-platform nav button
- [x] 4. Wire `location` data in `src/content/about-page.ts` (coordinates/address pending for now, button disabled when coords pending)
- [x] 5. Insert `<CompanyLocation location={config.location} />` into `src/pages/about.astro` after CompanyProfile
- [x] 6. `npm run check` + `npm run build` verify zero errors / zero broken links
- [x] 7. Browser verify: map card renders, pending state shows disabled button, build-time URL generation works
