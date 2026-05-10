const fs = require('fs');

let f = fs.readFileSync('src/app/client/coffrets/page.tsx', 'utf8');

// Fix corrupted line 44 - replace everything from "const occasions" to the end of that line
f = f.replace(
  /const occasions = \[.*?\];.*/,
  "const occasions = ['Tous', 'R\u00e9novation', 'Am\u00e9nagement', 'D\u00e9pannage', 'Gros \u0152uvre'];"
);

fs.writeFileSync('src/app/client/coffrets/page.tsx', f, 'utf8');
console.log('Fixed coffrets occasions line');
