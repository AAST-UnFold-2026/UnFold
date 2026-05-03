
import sys

file_path = r'e:\NewFold\UnFold\src\app\globals.css'
try:
    with open(file_path, 'rb') as f:
        content = f.read()
    
    # Try to decode as utf-8 to find the first error
    try:
        content.decode('utf-8')
        print("File is valid UTF-8 according to Python.")
    except UnicodeDecodeError as e:
        print(f"UnicodeDecodeError at index {e.start}: {e.reason}")
        print(f"Offending byte: {content[e.start]}")
        
        # Context
        start = max(0, e.start - 50)
        end = min(len(content), e.start + 50)
        print(f"Context (bytes): {content[start:end]}")
        
        # Suggestion: replace with space or ?
        new_content = content[:e.start] + b' ' + content[e.start+1:]
        
        # Check if there are more
        while True:
            try:
                new_content.decode('utf-8')
                break
            except UnicodeDecodeError as e2:
                new_content = new_content[:e2.start] + b' ' + new_content[e2.start+1:]
        
        with open(file_path, 'wb') as f:
            f.write(new_content)
        print("Fixed invalid UTF-8 sequences by replacing them with spaces.")

except Exception as ex:
    print(f"Error: {ex}")
