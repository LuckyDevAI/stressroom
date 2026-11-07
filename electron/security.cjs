const APP_ORIGIN = 'https://stressroom.app';
function isAppUrl(value) {
  try { return new URL(value).origin === APP_ORIGIN; } catch { return false; }
}
function isExternalUrl(value) {
  try { return ['https:', 'mailto:'].includes(new URL(value).protocol); } catch { return false; }
}
module.exports = { APP_ORIGIN, isAppUrl, isExternalUrl };