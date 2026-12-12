# Baseline inventory of the two research source files (step S03)

Counts only; no source content is paraphrased here. Produced by the script at the end of this file, run from the
repository root on 2026-12-11 against the files as they stand at the start of S03. S13 reruns the same script and
compares.

Sources inventoried:

- `docs/research/competitor-features.md`: 1018 lines, 124375 bytes (`wc -c`).
- `docs/research/top-apps-feature-trees.md`: 424 lines, 37305 bytes (`wc -c`).

## Counting rules

A section is one heading line plus every line up to the line before the next heading of any level, so a parent
heading's row covers only its own intro lines and each child heading has its own row. Line ranges are inclusive. A
heading is a line that starts with one to six `#` characters and a space, outside a fenced code block. A file whose
first line is not a heading would get an "(unheaded intro)" row; both files start with a level 1 heading, so the intro
lines 1-17 of the first file and 1-5 of the second belong to their level 1 rows. In the second file the intro runs to
line 31 through two level 2 headings (rows 2 and 3, lines 6-24 and 25-31).

| Column | How it is counted |
| --- | --- |
| Lvl | Number of `#` characters of the section heading |
| Lines | First and last line of the section |
| Bytes | UTF-8 bytes of the section's lines, each with its newline |
| Rows | Data rows of pipe tables: lines starting with `\|` outside fences, excluding the first line of a table block (header) and the second (separator) |
| Stories | Occurrences of the text "As a " or "As an " (case-sensitive), anywhere including fenced tree blocks |
| URLs | Occurrences of `http://` or `https://` links |
| Cites | Occurrences of a bracketed source number such as `[12]`, `[O3]` or a works-cited number, anywhere |
| Items | Markdown list items (`-`, `*`, `+` or `1.` at line start, indented or not) outside fenced blocks |
| VERIFY | Occurrences of the literal tag `[VERIFY]`, anywhere including headings, fences and backticks |
| Quotes | Lines that start with `>` or contain a straight or curly double-quoted span of 10 or more characters |
| Conflicts | Lines that contain the word "conflict" in any case (conflict, conflicts, conflicting) |

"Sources" in the request is reported as two columns, URLs and Cites, because the files hold both links and numbered
citations. The totals row of each file is counted over the whole file independently of the rows; the script checks that
the rows sum to it, that the line ranges tile the file with no gap or overlap, and that bytes sum to the `wc -c`
size.

## docs/research/competitor-features.md

| # | Lvl | Heading text | Lines | Bytes | Rows | Stories | URLs | Cites | Items | VERIFY | Quotes | Conflicts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | Competitor features: Eat & Track | 1-17 | 1403 | 0 | 0 | 0 | 0 | 0 | 0 | 5 | 0 |
| 2 | 2 | Eat & Track | 18-23 | 597 | 0 | 0 | 0 | 2 | 0 | 2 | 2 | 0 |
| 3 | 3 | A. Identity | 24-44 | 2160 | 16 | 0 | 4 | 15 | 0 | 1 | 1 | 0 |
| 4 | 3 | B. Feature inventory | 45-115 | 9706 | 46 | 0 | 0 | 74 | 0 | 39 | 6 | 3 |
| 5 | 3 | C. Change timeline | 116-154 | 4646 | 30 | 0 | 0 | 34 | 0 | 6 | 2 | 1 |
| 6 | 3 | D. User appraisal of new features | 155-183 | 3991 | 4 | 0 | 0 | 11 | 10 | 4 | 8 | 0 |
| 7 | 3 | E. Feature tree of user stories | 184-284 | 9986 | 0 | 39 | 0 | 65 | 0 | 2 | 0 | 0 |
| 8 | 3 | F. Gaps and [VERIFY] items | 285-312 | 4304 | 0 | 0 | 0 | 30 | 22 | 8 | 3 | 3 |
| 9 | 3 | G. Sources | 313-346 | 5352 | 0 | 0 | 27 | 3 | 28 | 0 | 1 | 0 |
| 10 | 3 | Research log | 347-354 | 1158 | 0 | 0 | 0 | 10 | 5 | 0 | 0 | 0 |
| 11 | 3 | Review (C3) | 355-362 | 575 | 0 | 0 | 0 | 6 | 0 | 2 | 2 | 0 |
| 12 | 2 | Store disambiguation (from report) | 363-372 | 2374 | 0 | 0 | 0 | 0 | 0 | 2 | 2 | 0 |
| 13 | 3 | Disambiguation table (report) | 373-381 | 2261 | 4 | 0 | 6 | 0 | 0 | 1 | 0 | 0 |
| 14 | 3 | Closing statement of the report | 382-385 | 429 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 15 | 3 | Excluded homonyms: sources (report, section G and works cited) | 386-405 | 1812 | 10 | 0 | 10 | 2 | 0 | 0 | 0 | 0 |
| 16 | 2 | Eat and Track (Campbell Ventures LLC) (from report) | 406-409 | 498 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 17 | 3 | A. Identity | 410-425 | 1047 | 0 | 0 | 1 | 0 | 7 | 1 | 0 | 0 |
| 18 | 3 | B. Feature inventory | 426-449 | 5808 | 15 | 0 | 0 | 0 | 0 | 35 | 3 | 0 |
| 19 | 3 | C. Change timeline | 450-465 | 2968 | 9 | 0 | 0 | 0 | 0 | 11 | 2 | 0 |
| 20 | 3 | D. User appraisal of new features | 466-469 | 555 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 21 | 3 | E. Feature tree of user stories | 470-524 | 6122 | 0 | 18 | 0 | 0 | 0 | 6 | 0 | 0 |
| 22 | 3 | F. Gaps and [VERIFY] items | 525-534 | 898 | 0 | 0 | 0 | 0 | 4 | 5 | 1 | 0 |
| 23 | 3 | G. Sources (report) | 535-575 | 4937 | 31 | 0 | 31 | 0 | 0 | 1 | 1 | 0 |
| 24 | 2 | Mero: Macro Meal Planner (from report) | 576-579 | 630 | 0 | 0 | 0 | 2 | 0 | 1 | 1 | 1 |
| 25 | 3 | A. Identity | 580-595 | 1133 | 0 | 0 | 3 | 0 | 7 | 0 | 0 | 0 |
| 26 | 3 | B. Feature inventory | 596-618 | 5290 | 12 | 0 | 0 | 0 | 0 | 7 | 1 | 0 |
| 27 | 3 | C. Change timeline | 619-636 | 2558 | 11 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 28 | 3 | D. User appraisal of new features | 637-666 | 3347 | 0 | 0 | 0 | 0 | 13 | 3 | 3 | 0 |
| 29 | 3 | E. Feature tree of user stories | 667-712 | 5059 | 0 | 13 | 0 | 0 | 0 | 7 | 1 | 0 |
| 30 | 3 | F. Gaps and [VERIFY] items | 713-741 | 4739 | 0 | 0 | 0 | 27 | 18 | 7 | 4 | 2 |
| 31 | 3 | G. Sources (report) | 742-812 | 8752 | 61 | 0 | 61 | 0 | 0 | 0 | 0 | 0 |
| 32 | 3 | Our research (our own web search, not from the report) | 813-820 | 1394 | 0 | 0 | 0 | 5 | 0 | 1 | 2 | 1 |
| 33 | 4 | A. Identity (our research) | 821-833 | 945 | 8 | 0 | 3 | 13 | 0 | 3 | 1 | 0 |
| 34 | 4 | B. Feature inventory (our research) | 834-859 | 3857 | 17 | 0 | 0 | 62 | 0 | 11 | 1 | 1 |
| 35 | 4 | C. Change timeline (our research) | 860-879 | 1471 | 11 | 0 | 0 | 13 | 0 | 3 | 0 | 1 |
| 36 | 4 | D. User appraisal of new features (our research) | 880-888 | 779 | 2 | 0 | 0 | 3 | 0 | 1 | 1 | 0 |
| 37 | 4 | E. Feature tree (our research) | 889-933 | 3479 | 0 | 14 | 0 | 29 | 0 | 0 | 1 | 0 |
| 38 | 4 | F. Gaps and [VERIFY] items (our research) | 934-946 | 1510 | 0 | 0 | 0 | 16 | 10 | 10 | 2 | 1 |
| 39 | 4 | G. Sources (our research) | 947-960 | 1513 | 0 | 0 | 12 | 11 | 11 | 0 | 2 | 0 |
| 40 | 4 | Research log (our research) | 961-970 | 864 | 3 | 0 | 0 | 8 | 0 | 0 | 1 | 0 |
| 41 | 2 | Mero Aahar (softech Foundation / Shrijana Rijal) (from report) | 971-974 | 543 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| 42 | 3 | A. Identity | 975-984 | 787 | 0 | 0 | 1 | 0 | 7 | 6 | 1 | 0 |
| 43 | 3 | B. Feature inventory | 985-988 | 185 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 44 | 3 | C. Change timeline | 989-992 | 123 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 45 | 3 | D. User appraisal of new features | 993-996 | 137 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 46 | 3 | E. Feature tree of user stories | 997-1000 | 239 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 47 | 3 | F. Gaps and [VERIFY] items | 1001-1005 | 454 | 0 | 0 | 0 | 0 | 2 | 3 | 0 | 0 |
| 48 | 3 | G. Sources (report) | 1006-1018 | 1000 | 6 | 0 | 6 | 0 | 0 | 1 | 0 | 0 |
| Total | | 48 sections | 1-1018 | 124375 | 296 | 84 | 165 | 441 | 144 | 199 | 65 | 14 |

Checks: line ranges tile 1-1018 with no gap or overlap; bytes sum to 124375, equal to `wc -c`; every column sum equals
the whole-file count.

## docs/research/top-apps-feature-trees.md

| # | Lvl | Heading text | Lines | Bytes | Rows | Stories | URLs | Cites | Items | VERIFY | Quotes | Conflicts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | Competitor features: top food and exercise trackers (feature trees) | 1-5 | 277 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2 | 2 | How the three apps were chosen | 6-24 | 1388 | 0 | 0 | 1 | 0 | 3 | 2 | 0 | 1 |
| 3 | 2 | Review status | 25-31 | 465 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 4 | 2 | 1. MyFitnessPal | 32-33 | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5 | 3 | A. Identity | 34-43 | 835 | 0 | 0 | 3 | 9 | 7 | 2 | 1 | 0 |
| 6 | 3 | B. Feature inventory | 44-83 | 3947 | 33 | 0 | 0 | 86 | 0 | 30 | 0 | 0 |
| 7 | 3 | E. Feature tree | 84-144 | 3949 | 0 | 23 | 0 | 34 | 0 | 16 | 0 | 0 |
| 8 | 3 | F. Gaps and [VERIFY] | 145-155 | 1081 | 0 | 0 | 0 | 21 | 8 | 1 | 2 | 0 |
| 9 | 3 | G. Sources | 156-167 | 761 | 0 | 0 | 9 | 0 | 9 | 0 | 0 | 0 |
| 10 | 2 | 2. YAZIO | 168-169 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 11 | 3 | A. Identity | 170-180 | 1097 | 0 | 0 | 3 | 13 | 8 | 2 | 2 | 0 |
| 12 | 3 | B. Feature inventory | 181-213 | 3618 | 26 | 0 | 0 | 51 | 0 | 12 | 3 | 2 |
| 13 | 3 | E. Feature tree | 214-270 | 3984 | 0 | 18 | 0 | 42 | 0 | 5 | 0 | 2 |
| 14 | 3 | F. Gaps and [VERIFY] | 271-284 | 1578 | 0 | 0 | 1 | 17 | 11 | 4 | 0 | 3 |
| 15 | 3 | G. Sources | 285-297 | 1396 | 0 | 0 | 10 | 0 | 10 | 1 | 3 | 0 |
| 16 | 2 | 3. Lose It! | 298-299 | 16 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 17 | 3 | A. Identity | 300-309 | 1000 | 0 | 0 | 2 | 11 | 7 | 3 | 1 | 0 |
| 18 | 3 | B. Feature inventory | 310-339 | 4099 | 23 | 0 | 0 | 74 | 0 | 36 | 3 | 2 |
| 19 | 3 | E. Feature tree | 340-403 | 4994 | 0 | 21 | 0 | 43 | 0 | 8 | 0 | 1 |
| 20 | 3 | F. Gaps and [VERIFY] | 404-417 | 1909 | 0 | 0 | 0 | 14 | 11 | 8 | 3 | 2 |
| 21 | 3 | G. Sources | 418-424 | 878 | 0 | 0 | 6 | 0 | 5 | 0 | 1 | 0 |
| Total | | 21 sections | 1-424 | 37305 | 82 | 62 | 35 | 415 | 79 | 131 | 19 | 13 |

Checks: line ranges tile 1-424 with no gap or overlap; bytes sum to 37305, equal to `wc -c`; every column sum equals
the whole-file count.

## Grand totals

| Measure | competitor-features.md | top-apps-feature-trees.md | Both files |
| --- | --- | --- | --- |
| Sections (rows above) | 48 | 21 | 69 |
| Lines | 1018 | 424 | 1442 |
| Bytes | 124375 | 37305 | 161680 |
| Table rows (data) | 296 | 82 | 378 |
| User stories | 84 | 62 | 146 |
| URLs | 165 | 35 | 200 |
| Cites | 441 | 415 | 856 |
| List items | 144 | 79 | 223 |
| VERIFY tags | 199 | 131 | 330 |
| Quote lines | 65 | 19 | 84 |
| Conflict lines | 14 | 13 | 27 |

## Script

Save as `baseline-count.mjs` and run from the repository root with `node baseline-count.mjs`. With no arguments it reads
the two source files; its output is the tables above and the line "Checks ... OK", then "Grand total". The copy used for
this step is in the session scratchpad, `/tmp/claude-0/s/748617228305/scratchpad/baseline-count.mjs`.

```js
// Usage: node baseline-count.mjs [file ...]   (default: the two research source files, run from the repo root)
import { readFileSync } from 'node:fs';

const FILES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['docs/research/competitor-features.md', 'docs/research/top-apps-feature-trees.md'];
const COLS = ['rows', 'stories', 'urls', 'cites', 'items', 'verify', 'quotes', 'conflicts'];

function analyse(path) {
  const buf = readFileSync(path);
  const text = buf.toString('utf8');
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop(); // final newline
  const hasFinalNewline = text.endsWith('\n');
  const info = lines.map((raw, i) => ({
    n: i + 1,
    raw,
    bytes: Buffer.byteLength(raw, 'utf8') + (i < lines.length - 1 || hasFinalNewline ? 1 : 0),
  }));
  // fences, headings, table rows
  let inFence = false;
  let tableLine = 0; // position inside the current pipe-table block
  for (const l of info) {
    l.fence = /^\s*```/.test(l.raw);
    l.inFence = inFence || l.fence;
    if (l.fence) inFence = !inFence;
    l.heading = null;
    l.dataRow = false;
    if (l.inFence) {
      tableLine = 0;
      continue;
    }
    const h = /^(#{1,6})\s+(.*\S)\s*$/.exec(l.raw);
    if (h) l.heading = { level: h[1].length, text: h[2] };
    if (/^\s*\|/.test(l.raw)) {
      tableLine += 1;
      const isSep = /^\s*\|[\s:|-]+\|\s*$/.test(l.raw) && l.raw.includes('-');
      if (tableLine >= 3 || (tableLine === 2 && !isSep)) l.dataRow = true; // line 1 header, line 2 separator
    } else tableLine = 0;
  }
  const count = (l) => {
    const r = l.raw;
    return {
      rows: l.dataRow ? 1 : 0,
      stories: (r.match(/\bAs an? /g) || []).length,
      urls: (r.match(/https?:\/\/[^\s)>\]|`]+/g) || []).length,
      cites: (r.match(/\[(?:O?\d+|WC\d+)\]/g) || []).length,
      items: !l.inFence && /^\s*(?:[-*+]|\d+\.)\s/.test(r) ? 1 : 0,
      verify: (r.match(/\[VERIFY\]/g) || []).length,
      quotes: /^\s*>/.test(r) || /"[^"]{10,}"|“[^”]{10,}”/.test(r) ? 1 : 0,
      conflicts: /conflict/i.test(r) ? 1 : 0,
    };
  };
  // sections: from a heading to the line before the next heading; an unheaded start is its own section
  const starts = info.filter((l) => l.heading).map((l) => l.n);
  if (!starts.length || starts[0] !== 1) starts.unshift(1);
  const sections = starts.map((s, k) => {
    const e = k + 1 < starts.length ? starts[k + 1] - 1 : info.length;
    const own = info[s - 1].heading;
    const sec = { start: s, end: e, level: own ? own.level : 0, title: own ? own.text : '(unheaded intro)', bytes: 0 };
    for (const c of COLS) sec[c] = 0;
    for (let n = s; n <= e; n++) {
      sec.bytes += info[n - 1].bytes;
      const c = count(info[n - 1]);
      for (const k2 of COLS) sec[k2] += c[k2];
    }
    return sec;
  });
  const whole = { lines: info.length, bytes: buf.length };
  for (const c of COLS) whole[c] = info.reduce((a, l) => a + count(l)[c], 0);
  // checks
  const problems = [];
  let expect = 1;
  for (const s of sections) {
    if (s.start !== expect) problems.push(`gap or overlap at line ${s.start} (expected ${expect})`);
    expect = s.end + 1;
  }
  if (expect !== info.length + 1) problems.push('sections do not reach the last line');
  const sum = (k) => sections.reduce((a, s) => a + s[k], 0);
  if (sum('bytes') !== buf.length) problems.push(`bytes ${sum('bytes')} != file ${buf.length}`);
  for (const c of COLS) if (sum(c) !== whole[c]) problems.push(`${c}: sections ${sum(c)} != whole ${whole[c]}`);
  return { path, sections, whole, problems };
}

const esc = (s) => s.replace(/\|/g, '\\|');
const grand = { sections: 0, lines: 0, bytes: 0 };
for (const c of COLS) grand[c] = 0;
for (const f of FILES) {
  const a = analyse(f);
  console.log(`\n### ${f}\n`);
  console.log('| # | Lvl | Heading text | Lines | Bytes | Rows | Stories | URLs | Cites | Items | VERIFY | Quotes | Conflicts |');
  console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |');
  a.sections.forEach((s, i) => {
    console.log(
      `| ${i + 1} | ${s.level} | ${esc(s.title)} | ${s.start}-${s.end} | ${s.bytes} | ${COLS.map((c) => s[c]).join(' | ')} |`,
    );
  });
  console.log(
    `| Total | | ${a.sections.length} sections | 1-${a.whole.lines} | ${a.whole.bytes} | ${COLS.map((c) => a.whole[c]).join(' | ')} |`,
  );
  console.log(`\nChecks for ${f}: ${a.problems.length ? 'FAIL: ' + a.problems.join('; ') : 'OK (tiling, bytes, column sums)'}`);
  grand.sections += a.sections.length;
  grand.lines += a.whole.lines;
  grand.bytes += a.whole.bytes;
  for (const c of COLS) grand[c] += a.whole[c];
}
console.log(
  `\nGrand total: ${grand.sections} sections | ${grand.lines} lines | ${grand.bytes} bytes | ` +
    COLS.map((c) => `${c} ${grand[c]}`).join(' | '),
);
```

## Notes for S13

- The two level 2 rows "1. MyFitnessPal", "2. YAZIO" and "3. Lose It!" in the second file have only the heading line and
  a blank line, so their counts are zero.
- Headings that contain the tag text, such as "F. Gaps and [VERIFY] items", add to the VERIFY column of their own row.
- The first file has 4 fenced blocks (fence lines 188, 283, 476, 523, 673, 711, 891, 931); the second has 3 (fence
  lines 86, 143, 216, 269, 342, 402). Story counts include the fenced tree blocks; list item counts do not.
- The counts are heuristics defined above, not semantic counts; they are meant to be rerun and compared, not read as
  the number of features.
