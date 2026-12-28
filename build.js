// ينسخ الموقع إلى dist ويضع رابط الموقع الفعلي حتى تظهر صورة المعاينة في واتساب
const fs = require('fs');
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || '';
const site = host ? (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '') : '';
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });
const file = 'dist/index.html';
fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll('__SITE_URL__', site));
console.log('Built dist/', site || '(no site URL)');
