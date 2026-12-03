# Installation
Extract the ZIP into the root of your existing portfolio repository, replacing `src/data/projects.ts`. The two Markdown files are reference notes and need not be committed.

Check changes and build:

```bash
git diff -- src/data/projects.ts
npm run build
```

Review both English and Indonesian pages, then commit and push yourself:

```bash
git add src/data/projects.ts
git commit -m "refactor: improve bilingual portfolio project content"
git push
```

No remote changes have been made.
