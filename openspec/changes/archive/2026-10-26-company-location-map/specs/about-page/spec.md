# Spec: about-page

## Requirement: About page renders Company Location section

The about page includes a Company Location section between Company Profile and Core Team.

### Scenario: Default state when coordinates are pending
- **WHEN** coordinates are `pending`
- **THEN** the section renders a schematic map card with "示意地图 · 非真实定位" label
- **AND** address shows as pending tag
- **AND** "查看地图" button is disabled

### Scenario: Ready state when coordinates configured
- **WHEN** coordinates (lat/lng/address) are `ready`
- **THEN** the section renders the same schematic map card
- **AND** address text is visible
- **AND** "查看地图" button links to the generated navigation URL

---

## Requirement: Navigation URL generation

The navigation URL follows platform conventions.

### Scenario: Amap universal URL
- **WHEN** `lat` and `lng` are both `ready`
- **THEN** the generated URL uses `https://uri.amap.com/marker?position=lng,lat&name=<companyName>`
- **AND** this URL auto-opens native Amap app on mobile and web map on desktop

### Scenario: No coordinates → disabled button
- **WHEN** either `lat` or `lng` is `pending`
- **THEN** button renders as disabled with pending behavior
