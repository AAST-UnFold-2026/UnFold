const fs = require('fs');
const path = '/Users/mostafanasser/Desktop/Graduation Project/AAST-UNFOLD-2026/UnFold/src/app/(pages)/company/enterprise-projects/create/page.tsx';

let content = fs.readFileSync(path, 'utf8');

// Colors
content = content.replace(/bg-\[#06030F\]/g, 'bg-background');
content = content.replace(/text-white\/[0-9]+/g, 'text-muted-foreground');
content = content.replace(/text-white/g, 'text-foreground');
content = content.replace(/border-white\/[0-9]+/g, 'border-border');
content = content.replace(/bg-white\/5/g, 'bg-muted/20');
content = content.replace(/bg-white\/10/g, 'bg-muted/40');
content = content.replace(/bg-black\/[0-9]+/g, 'bg-muted/30');
content = content.replace(/bg-white text-black hover:bg-white\/90/g, 'bg-foreground text-background hover:bg-foreground/90');
content = content.replace(/text-black/g, 'text-primary-foreground');

fs.writeFileSync(path, content);
console.log('Replaced tokens');
