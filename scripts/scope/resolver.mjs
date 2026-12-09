// Scope resolver (FLOW 08; moved from src/scope by WP-013, RV4-030). Pure: no I/O.
// Given the feature register and a selection, returns the transitive dependency closure with the reason each
// feature was included, the eligibility issues inside the closure, cycles, and a deterministic build order.

export const ELIGIBLE = new Set(['foundational', 'v1-standalone', 'v1-prereq']);

/**
 * @param {Array<{id:string,name:string,classification:string,dependsOn?:string[]}>} features
 * @param {string[]} selected feature ids chosen by the owner
 */
export function resolveScope(features, selected) {
  const byId = new Map(features.map((f) => [f.id, f]));
  const unknown = [...new Set(selected)].filter((id) => !byId.has(id)).sort();
  const reasons = new Map(); // id → { selected: boolean, requiredBy: string[] }
  const queue = [];
  for (const id of [...new Set(selected)].sort()) {
    if (!byId.has(id)) continue;
    reasons.set(id, { selected: true, requiredBy: [] });
    queue.push(id);
  }
  while (queue.length) {
    const id = queue.shift();
    for (const dep of byId.get(id).dependsOn ?? []) {
      if (!byId.has(dep)) continue;
      if (!reasons.has(dep)) {
        reasons.set(dep, { selected: false, requiredBy: [id] });
        queue.push(dep);
      } else if (!reasons.get(dep).requiredBy.includes(id)) reasons.get(dep).requiredBy.push(id);
    }
  }
  for (const r of reasons.values()) r.requiredBy.sort();
  const closure = [...reasons.keys()].sort();

  // Cycle detection and topological order (dependencies first; ties broken by id for determinism).
  const cycles = [];
  const state = new Map();
  const order = [];
  const visit = (id, path) => {
    if (state.get(id) === 'done') return;
    if (state.get(id) === 'active') {
      cycles.push([...path.slice(path.indexOf(id)), id]);
      return;
    }
    state.set(id, 'active');
    for (const dep of [...(byId.get(id).dependsOn ?? [])].filter((d) => reasons.has(d)).sort())
      visit(dep, [...path, id]);
    state.set(id, 'done');
    order.push(id);
  };
  for (const id of closure) visit(id, []);

  const issues = closure
    .filter((id) => !ELIGIBLE.has(byId.get(id).classification))
    .map((id) => ({
      id,
      classification: byId.get(id).classification,
      reason: byId.get(id).classificationReason ?? '',
    }));

  return {
    selected: [...new Set(selected)].filter((id) => byId.has(id)).sort(),
    unknown,
    closure,
    added: closure.filter((id) => !reasons.get(id).selected),
    why: Object.fromEntries(closure.map((id) => [id, reasons.get(id)])),
    order: cycles.length ? [] : order,
    cycles,
    issues,
    releasable: unknown.length === 0 && cycles.length === 0 && issues.length === 0,
  };
}

/** The chain that explains why `id` is in the closure, e.g. ["F-022", "F-021", "F-002"]. */
export function explain(result, id) {
  const chain = [id];
  let cur = id;
  const seen = new Set([id]);
  while (result.why[cur] && !result.why[cur].selected) {
    cur = result.why[cur].requiredBy[0];
    if (seen.has(cur)) break;
    seen.add(cur);
    chain.push(cur);
  }
  return chain.reverse();
}
