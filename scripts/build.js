// scripts/build.js — Rebuild index.html from source parts
// Usage: node scripts/build.js
// Reads: src/template.html (with placeholders), src/data/*.js
// Writes: index.html

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

// Read template
let template = fs.readFileSync(path.join(ROOT, 'src', 'template.html'), 'utf8');

// Read data files and inject
const platforms = fs.readFileSync(path.join(ROOT, 'src', 'data', 'platforms.js'), 'utf8');
const scenarios = fs.readFileSync(path.join(ROOT, 'src', 'data', 'scenarios.js'), 'utf8');
const questionnaire = fs.readFileSync(path.join(ROOT, 'src', 'data', 'questionnaire.js'), 'utf8');

template = template.replace('/* PLATFORMS_PLACEHOLDER */', platforms.trim());
template = template.replace('/* SCENARIOS_PLACEHOLDER */', scenarios.trim());
template = template.replace('/* QUESTIONNAIRE_PLACEHOLDER */', questionnaire.trim());

// Write output
fs.writeFileSync(path.join(ROOT, 'index.html'), template, 'utf8');

const kb = Math.round(fs.statSync(path.join(ROOT, 'index.html')).size / 1024);
console.log(`✅ Built index.html (${kb} KB)`);
