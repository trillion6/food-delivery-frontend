import fs from 'fs';
import { execSync } from 'child_process';

console.log('Running tsc to get errors...');
let output = '';
try {
  execSync('npx tsc --noEmit', { encoding: 'utf-8', stdio: 'pipe' });
} catch (error) {
  output = error.stdout || '';
}

const lines = output.split('\n');
const fixes = {};

for (const line of lines) {
  // Example: src/components/Cart/CartHeader.tsx(1,1): error TS6133: 'motion' is declared but its value is never read.
  const match = line.match(/^(.+?)\((\d+),(\d+)\): error TS6133: '(.+?)' is declared but its value is never read\./);
  if (match) {
    const [_, file, rowStr, col, name] = match;
    if (!fixes[file]) fixes[file] = [];
    fixes[file].push({ row: parseInt(rowStr) - 1, name });
  }

  // Example: src/pages/Portfolio/DesignSystemView.tsx(2,10): error TS2305: Module '"@/constants/design-tokens"' has no exported member 'DESIGN_TOKENS'.
  const noExportMatch = line.match(/^(.+?)\((\d+),(\d+)\): error TS2305:/);
  if (noExportMatch) {
    const [_, file, rowStr] = noExportMatch;
    if (!fixes[file]) fixes[file] = [];
    fixes[file].push({ row: parseInt(rowStr) - 1, type: 'remove_line' });
  }
}

for (const [file, items] of Object.entries(fixes)) {
  if (!fs.existsSync(file)) continue;
  let lines = fs.readFileSync(file, 'utf-8').split('\n');

  // Sort descending so row indices don't shift when we remove lines
  items.sort((a, b) => b.row - a.row);

  for (const item of items) {
    if (item.type === 'remove_line') {
      lines.splice(item.row, 1);
    } else {
      const { row, name } = item;
      // Basic regex to remove the unused variable from the line.
      // E.g. `import { motion } from 'framer-motion'` -> `import {} from 'framer-motion'` or remove it entirely.
      // E.g. `const { e } = event;` -> `const {} = event;` 
      // It's safer to just remove the specific word.
      let line = lines[row];
      if (line) {
          // If it's the only import, remove the whole line.
          if (new RegExp(`import\\s*\\{\\s*${name}\\s*\\}\\s*from`).test(line)) {
            lines.splice(row, 1);
          } else if (new RegExp(`import\\s*${name}\\s*from`).test(line)) {
            lines.splice(row, 1);
          } else {
            // Remove the name from a comma separated list
            line = line.replace(new RegExp(`\\b${name}\\s*,?\\s*`), '');
            // Clean up empty braces if any
            line = line.replace(/\{\s*\}/, '');
            // Clean up trailing commas inside braces
            line = line.replace(/,\s*\}/, '}');
            // Remove `import from 'framer-motion'` if it became empty
            if (/import\s*from/.test(line)) {
                lines.splice(row, 1);
            } else {
                lines[row] = line;
            }
          }
      }
    }
  }

  fs.writeFileSync(file, lines.join('\n'), 'utf-8');
  console.log(`Fixed ${file}`);
}

console.log('Done.');
