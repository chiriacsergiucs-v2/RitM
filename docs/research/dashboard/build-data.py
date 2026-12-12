#!/usr/bin/env python3
"""Build the dashboard data file from the feature-plan result documents.

Usage: python3 docs/research/dashboard/build-data.py <out.json>   (run from the repository root)
Parsing contract: docs/research/chain-of-thought-guide.md section 4. Proposals only.
"""
import json, re, sys, subprocess, collections, datetime

R = '.'
def read(p): return open(f'{R}/{p}', encoding='utf-8').read()
def cells(l): return [c.strip() for c in l.strip().strip('|').split('|')]
def rows(text, pat):
    out = []
    for i, l in enumerate(text.split('\n'), 1):
        if re.match(pat, l): out.append((i, cells(l)))
    return out
def section(text, start, end=None):
    a = text.index(start); b = text.index(end, a + len(start)) if end else len(text)
    return text[a:b]
def bullets(block):
    """'- Name: text' bullets at column 0, continuation lines indented."""
    out = collections.OrderedDict(); cur = None
    for l in block.split('\n'):
        m = re.match(r'^- ([A-Z][A-Za-z ]*?):\s?(.*)$', l)
        if m: cur = m.group(1); out[cur] = m.group(2); continue
        if cur is not None and (l.startswith('  ') or l.startswith('\t')): out[cur] += ' ' + l.strip()
        elif cur is not None and l.strip() == '': cur = None
    return {k: ' '.join(v.split()) for k, v in out.items()}
def ids(s, pref): return sorted(set(re.findall(rf'\b{pref}-\d+\b', s)), key=lambda x: int(x.split('-')[-1]))

cr = read('docs/research/competitor-research.md'); crl = cr.split('\n')
pr = read('docs/research/ritm-feature-proposals.md')
pl = read('docs/research/ritm-implementation-plan.md')
tr = read('docs/research/ritm-execution-traceability.md')
raw = read('docs/research/work/raw-features.md')
state = json.load(open(f'{R}/goals/ritm-feature-plan.state.json'))

# chapters and slots
chapters = []
for i, l in enumerate(crl, 1):
    m = re.match(r'^## Chapter (\d+)\. (.+)$', l)
    if m: chapters.append({'n': int(m.group(1)), 'name': m.group(2).strip(), 'line': i})
for k, c in enumerate(chapters): c['end'] = chapters[k + 1]['line'] - 1 if k + 1 < len(chapters) else len(crl)
slots = {}
for i, l in enumerate(crl, 1):
    m = re.match(r'<!-- SLOT: ([\w-]+) (BEGIN|END) -->', l)
    if m and m.group(1) != 'name': slots.setdefault(m.group(1), {})[m.group(2).lower()] = i
headings = [{'line': i, 'level': len(m.group(1)), 'text': m.group(2).strip()} for i, l in enumerate(crl, 1) if (m := re.match(r'^(#{2,5}) (.+)$', l))]

# raw rows
rawrows = []
for i, c in rows(raw, r'^\| RAW-'):
    rid = c[0]; app = re.match(r'RAW-([A-Z]+)-', rid).group(1)
    if re.match(r'^[BE]\b', c[1]): sec, feat, tier, tags, src = c[1], c[2], c[3], c[4], c[-1]
    else: sec, feat, tier, tags, src = c[2], c[3], c[4], c[5], c[-1]
    ln = re.findall(r'(?:competitor-research\.md:|line )(\d+)', src)
    rawrows.append({'id': rid, 'app': app, 'section': sec, 'feature': feat, 'tier': tier, 'tags': tags, 'source': src, 'line': int(ln[0]) if ln else None})

# catalogue
cat_sec = cr[cr.index('<!-- SLOT: catalogue-features BEGIN -->'):cr.index('<!-- SLOT: catalogue-features END -->')]
catalogue = []; area = None
for l in cat_sec.split('\n'):
    m = re.match(r'^### (13\.\d+) (.+)$', l)
    if m: area = m.group(2).strip(); continue
    if l.startswith('| CAT-'):
        c = cells(l); catalogue.append({'id': c[0], 'name': c[1], 'names': c[2], 'apps': c[3], 'rawIds': ids(c[4], 'RAW-[A-Z]+'), 'tags': c[5], 'area': area})
impl_sec = cr[cr.index('<!-- SLOT: catalogue-implementation BEGIN -->'):cr.index('<!-- SLOT: catalogue-implementation END -->')]
implementation = {}
cur = None; fence = False
for l in impl_sec.split('\n'):
    if l.startswith('```'): fence = not fence; continue
    if fence: continue
    m = re.match(r'^Catalogue feature: (CAT-\d+)', l)
    if m: cur = m.group(1); implementation[cur] = {'rows': [], 'usersSay': ''}; continue
    if cur and l.startswith('|') and not l.startswith('| App') and not l.startswith('| ---'):
        c = cells(l)
        if len(c) >= 8 and re.search(r'RAW-', c[1]): implementation[cur]['rows'].append({'app': c[0], 'raw': ids(c[1], 'RAW-[A-Z]+'), 'behaviour': c[2], 'tier': c[3], 'platform': c[4], 'limits': c[5], 'firstSeen': c[6], 'source': c[7]})
    if cur and l.startswith('What users say:'): implementation[cur]['usersSay'] = l[len('What users say:'):].strip()
    elif cur and implementation[cur]['usersSay'] and not l.startswith(('|', '#', '-')) and l.strip() and not l.startswith('Catalogue feature'): implementation[cur]['usersSay'] += ' ' + l.strip()

# entries
tbl = section(pr, '## Proposal table', '\n## Summary')
entries = collections.OrderedDict()
for i, c in rows(tbl, r'^\| PF-\d+ \|'):
    entries[c[0]] = {'id': c[0], 'catalogueCell': c[1], 'catalogue': (re.search(r'CAT-\d+', c[1]) or [None])[0] if re.search(r'CAT-\d+', c[1]) else None, 'apps': c[2], 'domain': c[3], 'registerStatus': c[4], 'registerIds': ids(c[5], 'F'), 'scope': c[6], 'basis': c[7], 'implemented': c[8]}
ent_sec = section(pr, '\n## Entries\n', '\n## Dependencies, conflicts and ADR marks')
for blk in re.split(r'\n(?=#### PF-)', ent_sec)[1:]:
    m = re.match(r'#### (PF-\d+) (.+)', blk); e = entries[m.group(1)]; e['name'] = m.group(2).strip()
    b = bullets(blk); e['bullets'] = b
    e['effort'] = int(re.search(r'^(\d+)', b.get('Effort', '0')).group(1)) if re.search(r'^(\d+)', b.get('Effort', '')) else None
    na = b.get('Needs ADR', ''); e['needsAdr'] = 'creates' if re.match(r'`?yes', na, re.I) and not re.match(r'`?yes,? cites', na, re.I) else ('cites' if re.match(r'`?yes', na, re.I) else 'no')
    e['verify'] = blk.count('[VERIFY')
for e in entries.values():
    e.setdefault('name', ''); e.setdefault('bullets', {}); e.setdefault('effort', None); e.setdefault('needsAdr', 'no'); e.setdefault('verify', 0)

# graph
s24 = section(pl, '## Dependency graph (S24)', '## Target architecture')
for i, c in rows(s24, r'^\| PF-\d+ \| '):
    if len(c) >= 7 and c[0] in entries:
        e = entries[c[0]]; e['layer'] = int(c[2]) if c[2].isdigit() else None; e['hard'] = ids(c[3], 'PF'); e['neededBy'] = ids(c[4], 'PF'); e['soft'] = ids(c[5], 'PF'); e['reasons'] = c[6]
for e in entries.values():
    for k in ('hard', 'neededBy', 'soft'): e.setdefault(k, [])
    e.setdefault('layer', None); e.setdefault('reasons', '')

# early decisions
s25 = section(pl, '## Target architecture and early decisions (S25)', '## ADR candidates (S26)')
eds = []
for blk in re.split(r'\n(?=#### ED-)', s25)[1:]:
    m = re.match(r'#### (ED-\d+) (.+)', blk); body = blk.split('\n', 1)[1]
    body = re.split(r'\n### ', body)[0]
    eds.append({'id': m.group(1), 'title': m.group(2).strip(), 'text': body.strip(), 'entries': ids(body, 'PF')})

# ADR candidates
s26 = section(pl, '## ADR candidates (S26)', '## Milestones (S27)')
pas = []
for i, c in rows(s26, r'^\| PA-\d+ \| '):
    if len(c) >= 9: pas.append({'id': c[0], 'question': c[1], 'options': c[2], 'evidence': c[3], 'entries': ids(c[4], 'PF'), 'earliest': c[5], 'milestone': (re.search(r'PM-\d+', c[6]) or [''])[0] if re.search(r'PM-\d+', c[6]) else c[6], 'owner': c[7], 'relation': c[8]})
cited_adrs = [{'adr': c[0], 'count': c[1], 'entries': ids(c[2], 'PF')} for i, c in rows(s26, r'^\| cited ADR-') if len(c) == 3]
def scope_class(s):
    if s.startswith('selected'): return 'selected'
    if s.startswith('mixed'): return 'mixed'
    if s.startswith('not in register'): return 'not in register'
    if 'nearest register row' in s: return 'nearest selected'
    return 'not selected'
for e in entries.values(): e['scopeClass'] = scope_class(e['scope'])

# milestones
s27 = section(pl, '## Milestones (S27)', '## Tasks (S28)')
milestones = []
summary = {c[0]: c for i, c in rows(s27, r'^\| PM-\d+ \| ')}
labels = ['Prerequisites:', 'Exit criteria:', 'Tests', 'Quality gates', 'Risk:', 'Stop conditions']
for blk in re.split(r'\n(?=### PM-\d+ )', s27)[1:]:
    m = re.match(r'### (PM-\d+) (.+)', blk); pid = m.group(1)
    feats = [{'id': c[0], 'name': c[1], 'effort': int(c[2]) if c[2].isdigit() else None, 'scope': c[3]} for i, c in rows(blk, r'^\| PF-\d+ \|') if len(c) == 4]
    secs = collections.OrderedDict(); cur = 'intro'; secs[cur] = []
    for l in blk.split('\n')[1:]:
        lab = next((x for x in labels if l.startswith(x)), None)
        if lab: cur = lab.rstrip(':'); secs[cur] = [l]; continue
        if l.startswith('| PF-') or l.startswith('| PF id') or l.startswith('| ---'): continue
        secs[cur].append(l)
    srow = summary.get(pid, [])
    milestones.append({'id': pid, 'name': m.group(2).strip(), 'summary': srow, 'entries': feats, 'entryIds': [f['id'] for f in feats], 'effort': sum(f['effort'] or 0 for f in feats), 'sections': {k: '\n'.join(v).strip() for k, v in secs.items()}, 'gates': ids('\n'.join(secs.get('Quality gates', [])), 'QG'), 'tests': ids('\n'.join(secs.get('Tests', [])), 'T')})
pf_pm = {f: m_['id'] for m_ in milestones for f in m_['entryIds']}
for e in entries.values(): e['milestone'] = pf_pm.get(e['id'])

# tasks
s28 = section(pl, '## Tasks (S28)', '### Index: entry to tasks')
tasks = []
for m in re.finditer(r'^##### (PT-\d+) (.+)\n((?:(?!##### |#### |### ).*\n?)*)', s28, re.M):
    b = bullets(m.group(3)); pf = (re.search(r'PF-\d+', b.get('Serves', '')) or [None])[0] if re.search(r'PF-\d+', b.get('Serves', '')) else None
    st = re.search(r'(As an? (?:client|trainer|visitor), I want.*)', b.get('Serves', ''))
    dep = b.get('Dependencies', '')
    tasks.append({'id': m.group(1), 'title': m.group(2).strip(), 'entry': pf, 'milestone': pf_pm.get(pf), 'fields': b,
                  'effort': int(re.search(r'^(\d+)', b.get('Effort', '0')).group(1)) if re.search(r'^\d+', b.get('Effort', '')) else None,
                  'story': st.group(1) if st else '', 'depsPt': [x for x in ids(dep, 'PT') if x != m.group(1)], 'depsPa': ids(dep, 'PA'),
                  'owner': sorted(set(re.findall(r'\b(?:OD|OPEN|OA)-\d+\b', dep))), 'tests': ids(b.get('Tests', ''), 'T'), 'po': ids(m.group(3), 'PO'), 'verify': m.group(3).count('[VERIFY')})
for t in tasks:
    if t['entry']: entries[t['entry']].setdefault('tasks', []).append(t['id'])
for e in entries.values(): e.setdefault('tasks', [])

# risks and questions
s29 = pl[pl.index('## Risks and OPEN items (S29)'):]
risks = [{'id': c[0], 'risk': c[1], 'cause': c[2], 'effect': c[3], 'likelihood': c[4], 'mitigation': c[5], 'owner': c[6], 'existing': c[7]} for i, c in rows(s29, r'^\| PRK-\d+ \|') if len(c) >= 8]
questions = [{'id': c[0], 'question': c[1], 'why': c[2], 'options': c[3], 'owner': c[4], 'existing': c[5], 'neededBy': c[6], 'refs': {'pf': ids(c[2], 'PF'), 'pa': ids(c[2], 'PA'), 'pt': ids(c[2], 'PT'), 'pm': ids(c[2], 'PM')}} for i, c in rows(s29, r'^\| PO-\d+ \|') if len(c) >= 7]

# matrix and sheet
A = [dict(zip(['entry', 'name', 'catalogue', 'source', 'milestone', 'tasks', 'pa', 'tests', 'gates', 'missing'], c)) for i, c in rows(section(tr, '### A. Entry to tasks', '### B. Task to entry'), r'^\| PF-\d+ \|') if len(c) == 10]
B = [dict(zip(['task', 'title', 'milestone', 'entry', 'catalogue', 'story', 'pa', 'tests', 'gates', 'missing'], c)) for i, c in rows(section(tr, '### B. Task to entry', '### Matrix script'), r'^\| PT-\d+ \|') if len(c) == 10]
order = [dict(zip(['order', 'decision', 'kind', 'neededBy', 'entries', 'source'], c)) for i, c in rows(section(tr, '### 1. Order of owner decisions', '### 2. Entries'), r'^\| \d+ \|') if len(c) == 6]
sheetE = [dict(zip(['entry', 'name', 'milestone', 'effort', 'scope', 'needsFirst', 'unblocks', 'decision'], c)) for i, c in rows(section(tr, '### 2. Entries (decision per entry)', '### 3. Tasks'), r'^\| PF-\d+ \|') if len(c) == 8]
sheetT = [dict(zip(['task', 'title', 'entry', 'milestone', 'effort', 'needsFirst', 'unblocks', 'decision'], c)) for i, c in rows(section(tr, '### 3. Tasks (decision per task)', '### Sheet script'), r'^\| PT-\d+ \|') if len(c) == 8]
def checks(p): return [{'check': c[0], 'result': c[1], 'detail': c[2]} for i, c in rows(read(p), r'^\| (?!Check|---)') if len(c) == 3]
head = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip()
verify = {k: read(v).count('[VERIFY') for k, v in {'research': 'docs/research/competitor-research.md', 'proposals': 'docs/research/ritm-feature-proposals.md', 'plan': 'docs/research/ritm-implementation-plan.md', 'traceability': 'docs/research/ritm-execution-traceability.md'}.items()}

data = {
    'meta': {'generatedAt': datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace('+00:00', 'Z'), 'head': head, 'verify': verify,
             'counts': {'apps': 7, 'chapters': len(chapters), 'raw': len(rawrows), 'catalogue': len(catalogue), 'entries': len(entries), 'hardEdges': sum(len(e['hard']) for e in entries.values()), 'softRelations': sum(len(e['soft']) for e in entries.values()), 'ed': len(eds), 'pa': len(pas), 'milestones': len(milestones), 'tasks': len(tasks), 'taskEffort': sum(t['effort'] or 0 for t in tasks), 'entryEffort': sum(e['effort'] or 0 for e in entries.values()), 'risks': len(risks), 'questions': len(questions), 'sheetRows': len(sheetE) + len(sheetT), 'orderRows': len(order)}},
    'chapters': chapters, 'slots': slots, 'headings': headings, 'researchLines': crl,
    'raw': rawrows, 'catalogue': catalogue, 'implementation': implementation,
    'entries': list(entries.values()), 'earlyDecisions': eds, 'adrCandidates': pas, 'citedAdrs': cited_adrs,
    'milestones': milestones, 'tasks': tasks, 'risks': risks, 'questions': questions,
    'matrixA': A, 'matrixB': B, 'sheet': {'order': order, 'entries': sheetE, 'tasks': sheetT},
    'checks': {'plan': checks('docs/research/work/plan-check.md'), 'final': checks('docs/research/work/final-check.md')},
    'steps': state['steps'],
}
out = sys.argv[1] if len(sys.argv) > 1 else 'dashboard-data.json'
json.dump(data, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
c = data['meta']['counts']; print(json.dumps(c)); print('implementation blocks', len(implementation), 'bytes', len(json.dumps(data, ensure_ascii=False).encode()))
