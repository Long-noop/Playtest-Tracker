# Regenerates sw.js with the list of files to cache offline. Run after changing index.html or audio_long/.
import os, hashlib, json
files = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
for d in ('audio_long/cau', 'audio_long/tonghop'):
    files += [d + '/' + f for f in sorted(os.listdir(d)) if f.endswith('.mp3')]
h = hashlib.sha1()
for f in files[1:]:
    h.update(open(f, 'rb').read())
tpl = open('sw.template.js', encoding='utf-8').read()
open('sw.js', 'w', encoding='utf-8').write(tpl.replace('__VERSION__', h.hexdigest()[:10]).replace('__FILES__', json.dumps(files, indent=0)))
print(len(files), 'files, version', h.hexdigest()[:10])
