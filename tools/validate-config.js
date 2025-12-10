const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const files = ['index.html', 'config.json'];

let ok = true;

files.forEach(f => {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) {
    console.error(`ERROR: Missing required file: ${f} (expected at ${p})`);
    ok = false;
  }
});

if (!ok) process.exit(1);

// validate config.json structure
try {
  const cfgPath = path.join(root, 'config.json');
  const raw = fs.readFileSync(cfgPath, 'utf8');
  const cfg = JSON.parse(raw);
  const required = ['appName', 'version', 'defaultUser', 'features'];
  required.forEach(k => {
    if (cfg[k] === undefined) {
      console.error(`ERROR: config.json missing required key: ${k}`);
      ok = false;
    }
  });
  if (cfg.defaultUser && !cfg.defaultUser.name) {
    console.error('ERROR: config.json.defaultUser.name is required');
    ok = false;
  }
} catch (e) {
  console.error('ERROR: Failed to read/parse config.json:', e.message);
  ok = false;
}

if (!ok) {
  console.error('\nRun the validator after fixing issues: npm run validate');
  process.exit(1);
}

console.log('Validation passed — required files and config keys are present.');
process.exit(0);
