
import sys

file_path = r'e:\NewFold\UnFold\src\app\(pages)\company\management\_components\mission-control-hud.tsx'
with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Fix the mangled CMD K part
# It might look like O~ or ⌘ depending on the environment
content = content.replace('O~', 'CMD')
content = content.replace('⌘', 'CMD')

# Fix the redundant breadcrumb
content = content.replace('{project?.name || "Global Mesh"}', '"Systems Mesh"')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Sanitized mission-control-hud.tsx")
