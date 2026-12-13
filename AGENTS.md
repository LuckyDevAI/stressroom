# Architecture
- Keep /download public and use manifest-only PWA installability without service workers; this preserves preview safety and does not promise offline AI.
- Package Electron from a whitelist of electron/ files only, loading the canonical HTTPS app in a sandboxed window; this avoids bundling secrets and keeps desktop aligned with the web release.
- Externalize desktop archives through lovable-assets and import the resulting pointers; binaries exceed the repository file-size limit.
- Bundle production web assets in Capacitor builds without a preview server URL; mobile deposits must not depend on a temporary preview.
- Generate native projects in GitHub Actions and apply reviewed settings with scripts, using the npm lockfile and an isolated Apple signing keychain; do not commit signing material or generated output.
- Export deposit sources with a whitelist and recursive exclusions, checksums and third-party license inventory; exclude environment files, user data, dependencies and repository metadata.
- Payment and paid-AI edge functions take the user, email and quantity from the verified JWT/server constants and build Stripe return URLs with `_shared/return-url.ts`; request values for these are never trusted.
- User-lookup SECURITY DEFINER functions (`has_role`, `get_effective_plan`, `has_active_subscription`) answer only for the caller, admins and service contexts; keep that guard when editing them.
- Admin CSV exports go through `src/lib/csv.ts`; it neutralizes spreadsheet formulas.
