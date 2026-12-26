import fs from 'node:fs';
const file = fs.readdirSync('/input')[0];
const input = fs.readFileSync('/input/' + file, 'utf8');
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', input.replace(/([^\n])([^\n])/gu, '$2$1'));
