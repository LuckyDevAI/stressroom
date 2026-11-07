const { packager } = require('@electron/packager');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

async function main() {
  const stage = await fs.mkdtemp(path.join(os.tmpdir(), 'stressroom-release-'));
  const source = path.resolve(__dirname);
  const input = path.join(stage, 'source');
  await fs.mkdir(input);
  for (const name of ['package.json', 'main.cjs', 'security.cjs', 'icon.png', 'icon.ico', 'icon.icns']) {
    await fs.copyFile(path.join(source, name), path.join(input, name));
  }
  const destinations = [
    ['win32', 'x64', 'windows-x64'], ['darwin', 'arm64', 'macos-arm64'],
    ['darwin', 'x64', 'macos-x64'], ['linux', 'x64', 'linux-x64'],
  ];
  const output = path.resolve(source, '../src/assets/downloads');
  await fs.mkdir(output, { recursive: true });
  for (const [platform, arch, label] of destinations) {
    const [folder] = await packager({ dir: input, name: 'StressRoom', platform, arch,
      electronVersion: '45.2.3', out: path.join(stage, 'packages'), overwrite: true,
      icon: path.join(input, platform === 'darwin' ? 'icon.icns' : platform === 'win32' ? 'icon.ico' : 'icon.png'),
      appBundleId: 'technology.apprentice.stressroom', appCategoryType: 'public.app-category.entertainment',
      prune: false, asar: true, executableName: 'StressRoom', });
    const extension = platform === 'linux' ? 'tar.gz' : 'zip';
    const archive = path.join(stage, `StressRoom-${label}.${extension}`);
    if (platform === 'linux') execFileSync('tar', ['czf', archive, '-C', path.dirname(folder), path.basename(folder)]);
    else execFileSync('python3', ['-c', `import zipfile,os,sys,stat
root,archive=sys.argv[1:]
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
 for base,dirs,files in os.walk(root):
  for name in files:
   p=os.path.join(base,name); rel=os.path.relpath(p,os.path.dirname(root))
   if os.path.islink(p):
    info=zipfile.ZipInfo(rel); info.create_system=3; info.external_attr=(stat.S_IFLNK|0o777)<<16; z.writestr(info,os.readlink(p))
   else: z.write(p,rel)
`, folder, archive]);
    // Inspect entries before making the file publicly downloadable.
    execFileSync('python3', ['-c', `import sys,zipfile,tarfile
p=sys.argv[1]
names=zipfile.ZipFile(p).namelist() if p.endswith('.zip') else tarfile.open(p).getnames()
assert names
assert not any('.git' in n.split('/') or '.env' in n.split('/') for n in names)
print('Verified archive:',len(names),'entries')`, archive], { stdio: 'inherit' });
    const pointer = execFileSync('lovable-assets', ['create', '--file', archive, '--filename', path.basename(archive)]);
    await fs.writeFile(path.join(output, `${path.basename(archive)}.asset.json`), pointer);
    console.log(`Ready: ${path.basename(archive)}`);
  }
  await fs.rm(stage, { recursive: true, force: true });
}
main().catch(error => { console.error(error); process.exitCode = 1; });