# Decomposition — [project name]

> Carve the product into a tree of testing folders. The structure should mirror the product structure. See `wiki/concepts/decomposition.md` for principles (mirror principle, naming stability, when to split).

## Recommendations

- **Avoid naming blocks with data names that change** ("Top 10 courses Spring 2026" → bad; "Course list" → good).
- **Each new page → a new folder.**
- **Steer clear of unnecessary detail** — only split when the split adds testing value.
- **Build for reusability** — if your decomposition forces rewrites every sprint, it's wrong.

## Tree

> Replace this template tree with the actual product structure. Use indentation or a markdown list.

```
[product name]/
├── auth/
│   ├── login/
│   ├── registration/
│   ├── forgot-password/
│   └── session-management/
├── dashboard/
│   ├── widgets/
│   └── notifications/
├── [feature 1]/
│   └── ...
├── [feature 2]/
│   └── ...
├── shared/
│   ├── navigation/
│   ├── search/
│   └── error-pages/
└── cross-cutting/
    ├── permissions/
    ├── localization/
    ├── accessibility/
    └── performance-budget/
```

## Per-folder notes

Use this section to capture per-area testing notes — known risks, owners, special concerns.

### auth/

- [ ] Owner: [tester]
- [ ] Risk: high (security-critical)
- [ ] Notes: see `checklists/web-app.md § Security` for baseline checks; pair with `wiki/concepts/permission-testing.md` for authorization matrix.

### dashboard/

- [ ] Owner: [tester]
- [ ] Risk: medium
- [ ] Notes:

### [feature N]/

- [ ] Owner:
- [ ] Risk:
- [ ] Notes:

## When the decomposition gets stale

Revisit when:

- A major refactor combines or splits features.
- A product-level rename happens (the "Profile" page becomes "Account").
- Cross-cutting features are added (search, notifications) that don't fit existing folders.
- Testing gaps surface in retros.
