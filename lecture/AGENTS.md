# Repository Guidelines

## Project Structure & Module Organization

This directory currently contains no application code, assets, tests, or build configuration. Keep the initial structure simple and introduce directories only when needed. For a code-based project, place source in `src/`, tests in `tests/`, and static resources in `assets/`. Put project documentation in `docs/` and explain the actual layout in `README.md` once files are added.

## Build, Test, and Development Commands

No build system, package manager, or development commands are configured yet. When introducing tooling, document exact installation, local development, build, and test commands in `README.md`. Commit the relevant manifest and lockfile together. Do not assume commands such as `npm test` or `make build` work until their configuration exists.

## Coding Style & Naming Conventions

Follow the conventions of the language and framework selected for the project. Use consistent indentation within each file and descriptive names for modules, functions, and assets. Prefer lowercase, hyphen-separated documentation and asset filenames, such as `campaign-brief.md`. Add formatter and linter configuration with the first implementation, and avoid unrelated formatting changes.

## Testing Guidelines

No test framework or coverage threshold has been established. Add appropriate automated tests when executable code is introduced. Name tests after the behavior they verify and follow the chosen framework’s discovery conventions. Document how to run them, and include regression coverage for bug fixes where practical.

## Commit & Pull Request Guidelines

This directory is not currently a Git repository, so no historical commit convention is available. Once version control is initialized, use concise, imperative commit subjects, such as `Add campaign asset directory`. Keep changes focused. Pull requests should explain the purpose, summarize validation, link relevant issues, and include screenshots for visual changes.

## Security & Configuration

Keep credentials and local configuration out of version control. Provide placeholder values in example configuration files and add generated output and local secrets to `.gitignore` when applicable.
