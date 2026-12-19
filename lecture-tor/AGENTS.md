# Repository Guidelines

## Project Structure & Module Organization

This directory, `lecture-tor/`, belongs to a Jekyll site using Just the Docs and GitHub Pages. It currently contains `Prompt_Codex_Revealjs_VPN_i_Tor.md`, the specification for a Polish VPN/Tor lecture; presentation source and local tooling are not yet implemented.

Keep future presentation HTML, CSS, JavaScript, and offline assets together here. The sibling `../lecture/` provides an existing Reveal.js example. In the parent site, `_labs/`, `_exercises/`, and `_announcements/` hold course content; `_layouts/`, `_includes/`, and `_sass/` define presentation and styling; `assets/` contains images and downloads. Never edit generated `_site/` output.

## Build, Test, and Development Commands

Run these commands from the parent site root (`cd ..` from this directory):

- `bundle install`: install the Ruby dependencies from `Gemfile`.
- `bundle exec jekyll build`: compile the site into `_site/`.
- `bundle exec jekyll serve`: build and preview at `http://localhost:4000`.

Once this directory has an `index.html`, `python3 -m http.server 8000 --bind 127.0.0.1` from `lecture-tor/` can serve it at `http://127.0.0.1:8000`. No local npm commands exist yet. Document any added tooling in a local `README.md`.

## Coding Style & Naming Conventions

Preserve Polish instructional text and UTF-8 characters. Use descriptive Markdown headings, fenced code blocks, and relative asset paths. Follow surrounding indentation; use two spaces for new YAML and frontend code. No local formatter or linter is configured.

Keep Jekyll YAML front matter first and match the relevant collection's fields. Existing naming examples include `RTO-7.md`, `ex_RBD_1.md`, and dated announcements. For the presentation, prefer semantic HTML, separate styles and initialization code, and editable SVG diagrams. Keep dependencies local, pinned, and accompanied by licenses.

## Testing Guidelines

No automated test framework or coverage threshold exists in this directory. Validate site changes with a Jekyll build. For presentation work, follow the brief's checks: 15 slides, 31 fragment steps, presenter notes, forward/back navigation, offline loading, and browser-console checks. Inspect layouts at 1366×768 and 1920×1080. Record results and unperformed checks in the PR.

## Commit & Pull Request Guidelines

History uses short descriptive subjects, such as `Fix reveal.js assets on GitHub Pages`, without a consistent prefix scheme. Use concise, action-oriented messages identifying the affected material.

Keep PRs focused. Describe the change, reference relevant issues or brief requirements, list validation commands, and include screenshots for visible changes. Preserve unrelated work and exclude generated output.
