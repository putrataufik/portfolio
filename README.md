# Portfolio polish
Run from the portfolio repository root with Node.js:

`node ./apply-portfolio-polish.cjs`

The script checks all expected source strings before writing the six files. It does not touch projects.ts, commit, push or install dependencies. Run once only. Review `git diff` and `npm run build`. The script itself need not be committed.
