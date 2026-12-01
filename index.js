'use strict';
function validUri(value) { try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol); } catch { return false; } }
function validateMetadata(data) {
  const errors = [];
  if (!data || typeof data !== 'object') return ['Metadata must be an object'];
  if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 32) errors.push('name must contain 1-32 characters');
  if (typeof data.symbol !== 'string' || !/^[A-Z0-9]{1,10}$/.test(data.symbol)) errors.push('symbol must be 1-10 uppercase letters or digits');
  if (typeof data.description !== 'string' || !data.description.trim() || data.description.length > 200) errors.push('description must contain 1-200 characters');
  if (!validUri(data.image)) errors.push('image must be an HTTP(S) URI');
  if (data.external_url !== undefined && !validUri(data.external_url)) errors.push('external_url must be an HTTP(S) URI');
  return errors;
}
if (require.main === module) {
  const fs = require('node:fs');
  try {
    if (!process.argv[2]) throw new Error('Usage: node index.js metadata.json');
    const errors = validateMetadata(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
    if (errors.length) { errors.forEach(x => console.log('- ' + x)); process.exitCode = 1; }
    else console.log('Metadata passed validation.');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { validateMetadata };
