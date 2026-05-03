import os
import re

directory = 'src/app/(pages)/company/management'

replacements = {
    # Backgrounds
    r'bg-\[\#06030F\]': 'bg-background',
    r'bg-\[\#0D0A1A\]': 'bg-background',
    r'bg-white/\[0\.0[1-9]\]': 'bg-muted/10',
    r'bg-white/5\b': 'bg-muted/10',
    r'bg-white/10\b': 'bg-muted/30',
    r'bg-white/20\b': 'bg-muted/50',
    r'bg-slate-900': 'bg-muted/20',
    r'bg-slate-800': 'bg-muted/40',
    r'bg-slate-950': 'bg-background',
    
    # Text
    r'text-white/80\b': 'text-foreground/80',
    r'text-white/60\b': 'text-muted-foreground',
    r'text-white/40\b': 'text-muted-foreground/70',
    r'text-white/30\b': 'text-muted-foreground/50',
    r'text-white/20\b': 'text-muted-foreground/40',
    r'text-white/10\b': 'text-muted-foreground/30',
    r'text-white\b': 'text-foreground',
    r'text-slate-300': 'text-foreground/80',
    r'text-slate-400': 'text-muted-foreground',
    r'text-slate-500': 'text-muted-foreground/80',

    # Borders
    r'border-white/5\b': 'border-border/30',
    r'border-white/10\b': 'border-border/50',
    r'border-white/20\b': 'border-border/80',
    r'border-slate-800': 'border-border',
    r'border-slate-700': 'border-border/80',

    # Shadows
    r'shadow-black/\d+': 'shadow-foreground/10',

    # UX Language
    r'Mission Control': 'Project Dashboard',
    r'Enterprise': 'Project',
}

for root, _, files in os.walk(directory):
    for file in files:
        if file.endswith('.tsx'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content
            for pattern, repl in replacements.items():
                new_content = re.sub(pattern, repl, new_content)
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Updated {filepath}")

print("Done")
