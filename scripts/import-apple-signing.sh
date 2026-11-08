#!/usr/bin/env bash
set -euo pipefail
# Never enable shell tracing: Apple credentials must not appear in action logs.
for name in APPLE_CERTIFICATE_P12_BASE64 APPLE_CERTIFICATE_PASSWORD APPLE_PROVISION_PROFILE_BASE64 APPLE_KEYCHAIN_PASSWORD; do
  test -n "${!name:-}" || { echo "Firma Apple incompleta: configura $name nei Secrets di GitHub."; exit 1; }
done
CERT="$RUNNER_TEMP/apple-certificate.p12"
PROFILE="$RUNNER_TEMP/apple-profile.mobileprovision"
KEYCHAIN="$RUNNER_TEMP/stressroom-signing.keychain-db"
printf '%s' "$APPLE_CERTIFICATE_P12_BASE64" | base64 --decode > "$CERT"
printf '%s' "$APPLE_PROVISION_PROFILE_BASE64" | base64 --decode > "$PROFILE"
security create-keychain -p "$APPLE_KEYCHAIN_PASSWORD" "$KEYCHAIN"
security set-keychain-settings -lut 21600 "$KEYCHAIN"
security unlock-keychain -p "$APPLE_KEYCHAIN_PASSWORD" "$KEYCHAIN"
security import "$CERT" -P "$APPLE_CERTIFICATE_PASSWORD" -A -t cert -f pkcs12 -k "$KEYCHAIN" > /dev/null
security set-key-partition-list -S apple-tool:,apple:,codesign: -s -k "$APPLE_KEYCHAIN_PASSWORD" "$KEYCHAIN" > /dev/null
security list-keychains -d user -s "$KEYCHAIN" "$HOME/Library/Keychains/login.keychain-db"
security cms -D -i "$PROFILE" > "$RUNNER_TEMP/apple-profile.plist"
PROFILE_UUID=$(/usr/libexec/PlistBuddy -c 'Print :UUID' "$RUNNER_TEMP/apple-profile.plist")
printf '%s' "$PROFILE_UUID" > "$RUNNER_TEMP/stressroom-profile-uuid"
mkdir -p "$HOME/Library/MobileDevice/Provisioning Profiles"
cp "$PROFILE" "$HOME/Library/MobileDevice/Provisioning Profiles/$PROFILE_UUID.mobileprovision"
rm -f "$CERT" "$PROFILE"