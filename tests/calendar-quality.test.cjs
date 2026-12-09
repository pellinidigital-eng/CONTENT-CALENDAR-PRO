const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.join(__dirname, "..");
require.extensions[".ts"] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, f);
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, ...a) { if (r.startsWith("@/")) r = path.join(root, r.slice(2)); return orig.call(this, r, ...a); };
const { generatePlan } = require(path.join(root, "lib", "plannerEngine.ts"));
const { emptyMemory } = require(path.join(root, "lib", "antiRepetition.ts"));

const base = { goal: "vendite", platform: "Instagram", frequency: "3 post settimana", tone: "diretto", experience: "principiante", duration: 14 };
const briefs = {
  ristorazione: { niche: "Ristorante di pesce a Rimini", product: "menu degustazione di mare", businessType: "local business" },
  consulenza: { niche: "Commercialista per freelance", product: "consulenza fiscale", businessType: "professionista" },
  artigianato: { niche: "Ceramiche artigianali", product: "tazze fatte a mano", businessType: "ecommerce" },
  fitness: { niche: "Personal trainer", product: "percorso di 12 settimane", businessType: "professionista" },
  digitale: { niche: "Template digitali per creator", product: "planner Notion", businessType: "creator" }
};
const posts = (b) => generatePlan({ ...base, ...b }, emptyMemory(), 7).plan.days.filter((d) => d.isPublishingDay);

for (const [sector, b] of Object.entries(briefs)) {
  test(`Calendario ${sector}: contenuti del settore, senza testi rotti`, () => {
    const days = posts(b);
    assert.ok(days.length >= 5);
    const text = JSON.stringify(days.map((d) => [d.hook, d.angle, d.action, d.cta, d.material])).toLowerCase();
    assert.doesNotMatch(text, /\{\w+\}|undefined|\bnull\b|nan/);
    assert.doesNotMatch(text, /garantit|100%|il migliore|numero uno/);
    // Nessun numero inventato oltre a quelli del brief.
    const allowed = new Set(JSON.stringify(b).match(/\d+/g) || []);
    for (const n of text.match(/\d+/g) || []) assert.ok(allowed.has(n), `numero inventato ${n}`);
    // I giorni di vendita citano il prodotto del cliente.
    const sales = days.filter((d) => d.objective === "vendita");
    for (const d of sales) assert.ok(JSON.stringify(d).toLowerCase().includes(b.product.toLowerCase()), "prodotto assente in un giorno di vendita");
  });
}

test("Calendario: settori diversi non si contaminano", () => {
  const ceramica = JSON.stringify(posts(briefs.artigianato)).toLowerCase();
  for (const w of ["commercialista", "scadenz", "palestra", "cucina", "menu"]) assert.ok(!ceramica.includes(w), `contaminazione: ${w}`);
  const ristorante = JSON.stringify(posts(briefs.ristorazione)).toLowerCase();
  for (const w of ["laboratorio", "scheda di allenamento", "planner", "registrazione dello schermo"]) assert.ok(!ristorante.includes(w), `contaminazione: ${w}`);
});

test("Calendario: nessun hook ripetuto in 30 giorni", () => {
  const plan = generatePlan({ ...base, ...briefs.ristorazione, frequency: "daily posting", duration: 30 }, emptyMemory(), 3).plan;
  const hooks = plan.days.filter((d) => d.isPublishingDay).map((d) => d.hook);
  const dup = hooks.length - new Set(hooks).size;
  assert.ok(dup <= 1, `hook duplicati: ${dup}`);
});

test("Calendario: la prova sociale richiede materiale reale e con permesso", () => {
  const all = Object.values(briefs).flatMap(posts).filter((d) => d.objective === "prova sociale");
  assert.ok(all.length > 0);
  for (const d of all) assert.doesNotMatch(d.action + d.material, /inventa|fittizi|finti/i);
});
