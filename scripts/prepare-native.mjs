import fs from 'node:fs/promises';
import path from 'node:path';

const platform = process.argv[2];
if (platform === 'android') {
  const manifest = 'android/app/src/main/AndroidManifest.xml';
  const xml = await fs.readFile(manifest, 'utf8');
  if (!xml.includes('android.permission.RECORD_AUDIO')) {
    await fs.writeFile(manifest, xml.replace('</manifest>', '    <uses-permission android:name="android.permission.RECORD_AUDIO" />\n</manifest>'));
  }
} else if (platform === 'ios') {
  const { execFileSync } = await import('node:child_process');
  const plist = 'ios/App/App/Info.plist';
  for (const [key, value] of Object.entries({
    NSMicrophoneUsageDescription: 'Il microfono serve per dettare il tuo sfogo.',
    NSSpeechRecognitionUsageDescription: 'Il riconoscimento vocale trascrive il tuo sfogo.',
    ITSAppUsesNonExemptEncryption: 'false',
  })) {
    const type = key === 'ITSAppUsesNonExemptEncryption' ? 'bool' : 'string';
    execFileSync('/usr/libexec/PlistBuddy', ['-c', `Add :${key} ${type} ${value}`, plist]);
  }
  const destination = 'ios/App/App/Assets.xcassets/AppIcon.appiconset';
  await fs.mkdir(destination, { recursive: true });
  execFileSync('sips', ['-z', '1024', '1024', 'public/icons/app-512.png', '--out', path.join(destination, 'AppIcon.png')]);
  await fs.writeFile(path.join(destination, 'Contents.json'), JSON.stringify({
    images: [{ filename: 'AppIcon.png', idiom: 'universal', platform: 'ios', size: '1024x1024' }],
    info: { author: 'xcode', version: 1 },
  }, null, 2));
} else {
  throw new Error('Choose android or ios');
}