# Architecture
- Keep /download public and use manifest-only PWA installability without service workers; this preserves preview safety and does not promise offline AI.
- Package Electron from a whitelist of electron/ files only, loading the canonical HTTPS app in a sandboxed window; this avoids bundling secrets and keeps desktop aligned with the web release.