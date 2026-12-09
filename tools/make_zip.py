"""www/ papkasini yangilanish zip fayliga joylaydi (index.html zip ildizida bo'ladi)."""
import os
import sys
import zipfile

src, out = sys.argv[1], sys.argv[2]
os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk(src):
        for f in files:
            full = os.path.join(root, f)
            z.write(full, os.path.relpath(full, src).replace(os.sep, '/'))
print('zip:', out, os.path.getsize(out), 'bayt')
