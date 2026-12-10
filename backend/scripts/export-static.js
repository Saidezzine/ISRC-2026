/**
 * Exports the website content (backend/src/data/conference.js) as static JSON
 * files into frontend/public/data/, so the site can be deployed without a server.
 * Runs automatically before every frontend build ("prebuild").
 */
const fs = require('fs');
const path = require('path');
const data = require('../src/data/conference');

const out = path.join(__dirname, '..', '..', 'frontend', 'public', 'data');
fs.mkdirSync(out, { recursive: true });

const files = {
  conference: data.conference,
  news: data.news,
  dates: { note: data.datesNote, items: data.dates },
  phases: data.phases,
  'call-for-papers': data.callForPapers,
  program: data.program,
  organization: data.organization,
  policies: data.policies,
  contacts: data.contacts,
};

for (const [name, value] of Object.entries(files)) {
  fs.writeFileSync(path.join(out, `${name}.json`), JSON.stringify(value, null, 2) + '\n');
}
console.log(`Exported ${Object.keys(files).length} data files to ${path.relative(process.cwd(), out)}`);
