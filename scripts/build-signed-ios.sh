#!/usr/bin/env bash
set -euo pipefail
test -n "${APPLE_TEAM_ID:-}" || { echo 'Configura APPLE_TEAM_ID nelle variabili GitHub.'; exit 1; }
export APPLE_EXPORT_METHOD="${APPLE_EXPORT_METHOD:-development}"
# Validate the profile without printing private device lists or entitlements.
python3 - <<'PY'
import os, plistlib, re
from pathlib import Path
root = Path(os.environ['RUNNER_TEMP'])
profile = plistlib.loads((root / 'apple-profile.plist').read_bytes())
team = os.environ['APPLE_TEAM_ID']
bundle = 'app.lovable.18237685b70b499eb5c8bc11b38c2e2a'
app_id = profile['Entitlements']['application-identifier']
prefix = profile['ApplicationIdentifierPrefix'][0] + '.'
if team not in profile['TeamIdentifier'] or app_id not in (prefix + bundle, prefix + '*'):
    raise SystemExit('Profilo Apple non compatibile con Team ID o identificativo app.')
method = os.environ['APPLE_EXPORT_METHOD']
if method not in ('development', 'ad-hoc', 'app-store', 'enterprise'):
    raise SystemExit('Metodo Apple non valido.')
project = Path('ios/App/App.xcodeproj/project.pbxproj')
text = project.read_text()
text = re.sub(r'CODE_SIGN_STYLE = Automatic;', 'CODE_SIGN_STYLE = Manual;', text)
text = re.sub(r'PRODUCT_BUNDLE_IDENTIFIER = [^;]+;', f'PRODUCT_BUNDLE_IDENTIFIER = {bundle};', text)
project.write_text(text)
options = {'method': method, 'teamID': team, 'signingStyle': 'manual',
           'provisioningProfiles': {bundle: profile['UUID']}}
(root / 'apple-export.plist').write_bytes(plistlib.dumps(options))
PY
PROFILE_UUID=$(cat "$RUNNER_TEMP/stressroom-profile-uuid")
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release -destination 'generic/platform=iOS' -archivePath "$RUNNER_TEMP/StressRoom.xcarchive" DEVELOPMENT_TEAM="$APPLE_TEAM_ID" CODE_SIGN_STYLE=Manual PROVISIONING_PROFILE_SPECIFIER="$PROFILE_UUID" archive > "$RUNNER_TEMP/ios-archive.log" 2>&1 || { echo 'Archiviazione Apple fallita. Controlla certificato, profilo e dispositivi autorizzati.'; exit 1; }
xcodebuild -exportArchive -archivePath "$RUNNER_TEMP/StressRoom.xcarchive" -exportPath "$RUNNER_TEMP/ios-export" -exportOptionsPlist "$RUNNER_TEMP/apple-export.plist" > "$RUNNER_TEMP/ios-export.log" 2>&1 || { echo 'Esportazione IPA fallita. Verifica che il metodo corrisponda al profilo Apple.'; exit 1; }