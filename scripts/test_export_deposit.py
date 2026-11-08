import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('export_deposit', Path(__file__).with_name('export-deposit.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class DepositRules(unittest.TestCase):
    def test_excludes_all_repository_metadata(self):
        self.assertFalse(module.allowed('src/nested/.git/config'))
        self.assertFalse(module.allowed('.git/config'))

    def test_excludes_all_environment_files(self):
        self.assertFalse(module.allowed('.env.production'))
        self.assertFalse(module.allowed('src/nested/.env.local'))

    def test_excludes_signing_material(self):
        for filename in ('apple.p12', 'apple.mobileprovision', 'android.keystore', 'key.pem'):
            self.assertFalse(module.allowed('scripts/' + filename))

    def test_excludes_dependencies_and_build_outputs(self):
        self.assertFalse(module.allowed('src/node_modules/package/index.js'))
        self.assertFalse(module.allowed('electron/build/app.exe'))
        self.assertFalse(module.allowed('dist/index.html'))

    def test_includes_application_and_release_sources(self):
        self.assertTrue(module.allowed('src/pages/Download.tsx'))
        self.assertTrue(module.allowed('.github/workflows/mobile-build.yml'))
        self.assertTrue(module.allowed('supabase/functions/tts-speak/index.ts'))
        self.assertTrue(module.allowed('package-lock.json'))

if __name__ == '__main__':
    unittest.main()