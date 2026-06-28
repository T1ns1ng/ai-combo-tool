// build-mp.js — Convert web data files to WeChat Mini Program CommonJS format
// Reads src/data/*.js and outputs miniprogram/data/*.js

const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src', 'data');
const OUT = path.join(__dirname, '..', 'miniprogram', 'data');

// Ensure output directory exists
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

// --- platforms.js ---
let platforms = fs.readFileSync(path.join(SRC, 'platforms.js'), 'utf-8');
// Replace declaration with module.exports
platforms = platforms.replace(/^const PLATFORMS = /, '');
platforms = `const PLATFORMS = ${platforms.trim()};\nmodule.exports = { PLATFORMS };\n`;
fs.writeFileSync(path.join(OUT, 'platforms.js'), platforms);

// --- scenarios.js ---
let scenarios = fs.readFileSync(path.join(SRC, 'scenarios.js'), 'utf-8');
scenarios = scenarios.replace(/^const SCENARIOS = /, '');
scenarios = `const SCENARIOS = ${scenarios.trim()};\nmodule.exports = { SCENARIOS };\n`;
fs.writeFileSync(path.join(OUT, 'scenarios.js'), scenarios);

// --- questionnaire.js ---
let questionnaire = fs.readFileSync(path.join(SRC, 'questionnaire.js'), 'utf-8');
// Fix: in Mini Programs, SCENARIOS is not a global — make runQuestionnaire accept it as param
questionnaire = questionnaire.replace(
  'function runQuestionnaire(answers)',
  'function runQuestionnaire(answers, SCENARIOS)'
);
// Append module.exports
questionnaire = questionnaire.trim() + '\nmodule.exports = { QUESTIONNAIRE, QUESTION_RULES, runQuestionnaire };\n';
fs.writeFileSync(path.join(OUT, 'questionnaire.js'), questionnaire);

console.log('✅ Mini Program data files built:');
console.log(`   ${path.join(OUT, 'platforms.js')}`);
console.log(`   ${path.join(OUT, 'scenarios.js')}`);
console.log(`   ${path.join(OUT, 'questionnaire.js')}`);
