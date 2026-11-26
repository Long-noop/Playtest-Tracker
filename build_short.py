#!/usr/bin/env python3
"""Split each answer into a short core part and an "extended" part (just in case the interviewer digs deeper).

- CORE below lists, per question key, which sentences (units) form the short answer; the rest is "mở rộng".
  Questions not listed keep their whole answer as the short answer.
- Writes `u` (units: [paragraph, is_ext, jp_segments, vi]) and `sa` (has short audio) into the app data in index.html.
- Generates audio_qa/s_XXX.mp3 (short answer audio, edge-tts Keita -10% like the full answers).
Run:  python3 build_short.py && python3 build_sw.py
"""
import asyncio, json, os, re, sys

CORE = {
    'stt:1': [0, 1, 2, 8, 9, 10, 11],
    'stt:2': [0, 1],
    'stt:3': [0, 1, 4, 6],
    'stt:6': [1],
    'stt:8': [0, 2],
    'stt:7': [0, 1, 2],
    'stt:9': [0, 1, 2],
    'stt:39': [0, 1, 2],
    'stt:40': [0, 1, 2],
    'stt:41': [0, 2],
    'stt:44': [0, 1],
    'stt:10': [0, 1],
    'stt:11': [0, 1],
    'new:日本のアニメやドラマ、テレビ番組を見たりしますか': [0, 1, 2, 3],
    'stt:12': [0, 3, 4],
    'stt:13': [0, 1],
    'stt:14': [0, 1],
    'stt:28': [0, 4],
    'stt:34': [0, 1, 3],
    'stt:35': [0, 1],
    'stt:25': [0, 1, 2],
    'stt:16': [0],
    'stt:17': [0, 1],
    'stt:19': [0, 1],
    'stt:18': [0, 3],
    'stt:20': [0, 2],
    'stt:23': [0, 1],
    'stt:21': [0, 1, 2],
    'stt:24': [0, 1, 2],
    'stt:31': [0, 4],
    'stt:33': [0, 1],
    'stt:37': [0, 1, 3, 6],
    'stt:38': [0, 2],
    'new:生活する環境が変わった経験はありますか？新しい環': [0, 2, 5],
    'stt:54': [0, 2],
    'stt:57': [0, 2, 3],
    'stt:60': [0, 2, 4],
    'stt:61': [0, 1],
    'stt:71': [0, 3],
    'stt:81': [0, 2, 4],
    'new:日本の情報は、どういうところから集めていますか？': [0, 3],
    'stt:92': [0, 2],
    'stt:101': [0, 1],
    'stt:97': [0, 2, 3],
    'stt:104': [0, 1],
}

VOICE, RATE = 'ja-JP-KeitaNeural', '-10%'
TTS_OVERRIDES = [('夜市', 'よいち'), ('日総工産', 'にっそうこうさん'), ('報連相（ほうれんそう）', 'ほうれんそう'),
                 ('報連相(ほうれんそう)', 'ほうれんそう'), ('報連相', 'ほうれんそう')]

JP_END = re.compile(r'(?<=[。？！])')

def split_jp(segs):
    out, cur = [], []
    for s in segs:
        if len(s) > 1:
            cur.append(s); continue
        for p in (p for p in JP_END.split(s[0]) if p):
            cur.append([p])
            if p[-1] in '。？！':
                out.append(cur); cur = []
    if cur:
        if out and all(len(x) == 1 and not x[0].strip(' 」』）)') for x in cur): out[-1] += cur
        else: out.append(cur)
    return out

def split_vi(t):
    return [x for x in re.split(r'(?<=[.!?])\s+(?=[A-ZÀ-Ỹ"“\'(])', t.strip()) if x]

def units(s):
    """(paragraph, jp_segs, vi); a paragraph whose JP/VI sentence counts differ stays one unit."""
    out = []
    for pi, (p, v) in enumerate(zip(s.get('a_jp') or [], s.get('a_vi') or [])):
        js, vs = split_jp(p), split_vi(v)
        out += [(pi, j, x) for j, x in zip(js, vs)] if len(js) == len(vs) else [(pi, p, v)]
    return out

plain = lambda segs: ''.join(x[0] for x in segs)

async def tts(text, path):
    import edge_tts
    for src, dst in TTS_OVERRIDES:
        text = text.replace(src, dst)
    await edge_tts.Communicate(text, VOICE, rate=RATE).save(path)

def main():
    h = open('index.html', encoding='utf-8').read()
    m = re.search(r'(<script id="app-data" type="application/json">)(.*?)(</script>)', h, re.S)
    D = json.loads(m.group(2))
    jobs, seen = [], set()
    for s in D['slides']:
        s.pop('u', None); s.pop('sa', None)
        core = CORE.get(s.get('key'))
        if not core or s.get('new'):
            continue
        seen.add(s['key'])
        u = units(s)
        assert max(core) < len(u), (s['key'], core, len(u))
        s['u'] = [[pi, 0 if k in core else 1, j, v] for k, (pi, j, v) in enumerate(u)]
        if s.get('stt') and s.get('aa'):
            path = f"audio_qa/s_{s['stt']:03d}.mp3"
            text = ''.join(plain(j) for k, (_, j, _) in enumerate(u) if k in core)
            s['sa'] = True
            if not os.path.exists(path) or '--force' in sys.argv:
                jobs.append((text, path))
    missing = set(CORE) - seen
    if missing: print('WARNING: keys not found:', missing)
    payload = (json.dumps(D, ensure_ascii=False, separators=(',', ':'))
               .replace('&', '\\u0026').replace('<', '\\u003c').replace('>', '\\u003e'))
    h = h[:m.start(2)] + payload + h[m.end(2):]
    open('index.html', 'w', encoding='utf-8').write(h)

    async def run():
        sem = asyncio.Semaphore(4)
        async def one(t, p):
            async with sem:
                await tts(t, p); print('  audio', p)
        await asyncio.gather(*(one(t, p) for t, p in jobs))
    if jobs: asyncio.run(run())
    print(f'{len(seen)} answers split, {len(jobs)} short audio files generated')

if __name__ == '__main__':
    main()
