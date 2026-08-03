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
  // Example: src/components/Cart/CartDrawer.tsx(3,1): error TS6133: 'React' is declared but its value is never read.
  const unusedMatch = line.match(/^(.+?)\((\d+),(\d+)\): error TS6133: '(.+?)' is declared but its value is never read\./);
  if (unusedMatch) {
    const [_, file, row, col, name] = unusedMatch;
    if (name === 'React') {
      if (!fixes[file]) fixes[file] = { removeReact: true, typeImports: [] };
      else fixes[file].removeReact = true;
    }
  }

  // Example: src/components/Cart/CartDrawer.tsx(4,10): error TS1484: 'CartItem' is a type and must be imported using a type-only import
  const typeMatch = line.match(/^(.+?)\((\d+),(\d+)\): error TS1484: '(.+?)' is a type and must be imported/);
  if (typeMatch) {
    const [_, file, row, col, typeName] = typeMatch;
    if (!fixes[file]) fixes[file] = { removeReact: false, typeImports: [] };
    fixes[file].typeImports.push(typeName);
  }
}

for (const [file, fix] of Object.entries(fixes)) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf-8');

  if (fix.removeReact) {
    content = content.replace(/^import\s+React\s+from\s+['"]react['"];?\r?\n/m, '');
    content = content.replace(/^import\s+\*\s+as\s+React\s+from\s+['"]react['"];?\r?\n/m, '');
  }

  for (const typeName of fix.typeImports) {
    // This is a naive regex for replacing `import { TypeName }` with `import type { TypeName }`
    // It works for simple imports like `import { WishlistCollection } from '@/data...'`
    const regex = new RegExp(`import\\s*\\{\\s*${typeName}\\s*\\}\\s*from`, 'g');
    content = content.replace(regex, `import type { ${typeName} } from`);
    
    // Also handle mixed imports like `import { Other, TypeName }`
    const regexMixed = new RegExp(`import\\s*\\{([^}]*)\\b${typeName}\\b([^}]*)\\}\\s*from`, 'g');
    content = content.replace(regexMixed, (match, before, after) => {
        // If it's already a type import, skip
        if (match.startsWith('import type')) return match;
        // Naive fix: just convert the whole block to type. This might break if there are value imports.
        // For our specific codebase, most are pure type imports.
        return match.replace('import {', 'import type {');
    });
  }

  fs.writeFileSync(file, content, 'utf-8');
  console.log(`Fixed ${file}`);
}

console.log('Done.');
