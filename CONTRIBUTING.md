# Contributing to NORA CLIENT

## Development checks

Before opening a pull request, run:

```bash
npm ci
npm run build
cargo check --manifest-path src-tauri/Cargo.toml
```

The GitHub Actions CI workflow runs the frontend build and Rust/Tauri compile check for pull requests into `main`.

## Branch and pull request conventions

- Use a focused branch such as `feature/crosshair-studio` or `fix/settings-load`.
- Keep pull requests focused and describe user-visible changes.
- Include manual test steps for interactive UI changes.
- Do not mark a pull request ready to merge until automated checks pass.

## Scope and safety

NORA is an independent desktop companion. Do not introduce game injection, memory editing, traffic interception, CAPTCHA bypass, credential collection, or automated gameplay. Any proposed game integration requires documented authorization and a reviewed technical design.
