# Architecture

Astro statically renders indexable HTML under the GitHub project-page base. A small bundled TypeScript client handles normalization, filters, consent, favorites, history, clipboard, and user-initiated search. `tldts` supplies maintained Public Suffix List semantics. Data, presentation, routes, adapters, and configuration are separate. No input reaches a KageDork server; search results are never fetched. Storage uses one versioned local key and malformed values fall back safely.
