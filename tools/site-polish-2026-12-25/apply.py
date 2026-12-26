#!/usr/bin/env python3
"""One-off: apply the Dec 25 2026 site polish to the working tree.

Reads the .ops files beside this script (line edits against the files as they
stand at commit 0a0e929) and polish.css.enc (appended to both stylesheets),
then checks every result against SHA256SUMS. Nothing is written unless every
file starts and ends at the expected checksum. Safe to delete after use.
"""
import hashlib, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))

def dec(s):
    s = re.sub(r'\{\{(\d+)\}\}', lambda m: ' ' * int(m.group(1)), s)
    return re.sub(r'\{\{U\+([0-9A-F]{4,6})\}\}', lambda m: chr(int(m.group(1), 16)), s)

def sha(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()

def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read()

def apply_ops(text, ops_text):
    lines = text.split('\n')
    src = ops_text.split('\n')
    ops, i = [], 0
    while i < len(src):
        head = src[i].split(' ')
        i += 1
        if head == ['']:
            continue
        kind = head[0]
        if kind == 'd':
            ops.append(('d', int(head[1]), int(head[2]), []))
        elif kind == 'a':
            n = int(head[2])
            ops.append(('a', int(head[1]), None, [dec(x) for x in src[i:i + n]]))
            i += n
        elif kind == 'c':
            n = int(head[3])
            ops.append(('c', int(head[1]), int(head[2]), [dec(x) for x in src[i:i + n]]))
            i += n
        elif kind == 's':
            ops.append(('s', int(head[1]), int(head[2]), [dec(src[i]), dec(src[i + 1])]))
            i += 2
        else:
            raise SystemExit('bad op line: %r' % src[i - 1])
    for kind, a, b, body in sorted(ops, key=lambda o: o[1], reverse=True):
        if kind == 'd':
            del lines[a - 1:b]
        elif kind == 'a':
            lines[a:a] = body
        elif kind == 'c':
            lines[a - 1:b] = body
        else:
            line, old, new = lines[a - 1], body[0], body[1]
            if line[b:b + len(old)] != old:
                raise SystemExit('substring mismatch at line %d' % a)
            lines[a - 1] = line[:b] + new + line[b + len(old):]
    return '\n'.join(lines)

def main():
    css_block = '\n'.join(dec(x) for x in read(os.path.join(HERE, 'polish.css.enc')).split('\n'))
    results, bad = {}, []
    for row in read(os.path.join(HERE, 'SHA256SUMS')).split('\n'):
        if not row.strip():
            continue
        path, before, after = row.split(' ')
        text = read(os.path.join(ROOT, path))
        if sha(text) == after:
            print('already applied  ', path)
            continue
        if sha(text) != before:
            bad.append('%s: unexpected starting content (%s)' % (path, sha(text)[:12]))
            continue
        if path.startswith('css/'):
            out = text + css_block
        else:
            out = apply_ops(text, read(os.path.join(HERE, os.path.basename(path) + '.ops')))
        if sha(out) != after:
            bad.append('%s: result checksum %s, expected %s' % (path, sha(out)[:12], after[:12]))
            continue
        results[path] = out
        print('ok               ', path)
    if bad:
        print('\n'.join(['NOT APPLIED:'] + bad))
        sys.exit(1)
    for path, out in results.items():
        with open(os.path.join(ROOT, path), 'w', encoding='utf-8', newline='') as f:
            f.write(out)
    print('wrote %d files' % len(results))

if __name__ == '__main__':
    main()
