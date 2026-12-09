/* eslint-disable @typescript-eslint/no-require-imports */
// Collaudo AI PRIVATO (5 brief) con tetto di spesa applicativo. Non tocca WordPress, clienti, crediti o produzione.
// Uso reale (a pagamento, solo dopo autorizzazione): PD_TRIAL_CONFIRM=yes OPENAI_API_KEY=... PD_AI_MODEL=... PD_AI_PRICE_IN_MICRO_PER_MTOK=... PD_AI_PRICE_OUT_MICRO_PER_MTOK=... node scripts/ai-trial.cjs
// Prova a secco (nessuna rete, nessun costo): node scripts/ai-trial.cjs --simulate
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.join(__dirname, "..");
require.extensions[".ts"] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, f);
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, ...a) { if (r.startsWith("@/")) r = path.join(root, r.slice(2)); return orig.call(this, r, ...a); };
const lib = (n) => require(path.join(root, "lib", n));
const { runPolish, parsePolishBody } = lib("ai/polish.ts");
const { collectFields } = lib("ai/fields.ts");
const { createOpenAiProvider, createSimulatedProvider } = lib("ai/providers.ts");
const { loadAiConfig } = lib("ai/config.ts");
const { runTrial, trialMarkdown } = lib("ai/trial.ts");
const { AI_SPEC } = lib("ai/spec.ts");
const { generatePlan } = lib("plannerEngine.ts");
const { emptyMemory } = lib("antiRepetition.ts");
const build = (input) => ({ brief: Object.fromEntries(Object.entries(input).map(([k, v]) => [k, String(v)])), local: { days: generatePlan(input, emptyMemory(), 7).plan.days.filter((d) => d.isPublishingDay).slice(0, 12) } });
const { CALENDAR_SELECTORS: SELECTORS } = lib("ai/selectors.ts");

const CASES = [
 {
  "name": "Ristorante di pesce a Rimini",
  "input": {
   "goal": "vendite",
   "platform": "Instagram",
   "frequency": "3 post settimana",
   "tone": "diretto",
   "experience": "principiante",
   "duration": 14,
   "niche": "Ristorante di pesce a Rimini",
   "product": "menu degustazione di mare",
   "businessType": "local business"
  }
 },
 {
  "name": "Commercialista per freelance",
  "input": {
   "goal": "vendite",
   "platform": "Instagram",
   "frequency": "3 post settimana",
   "tone": "diretto",
   "experience": "principiante",
   "duration": 14,
   "niche": "Commercialista per freelance",
   "product": "consulenza fiscale per partite IVA",
   "businessType": "professionista"
  }
 },
 {
  "name": "Ceramiche artigianali",
  "input": {
   "goal": "vendite",
   "platform": "Instagram",
   "frequency": "3 post settimana",
   "tone": "diretto",
   "experience": "principiante",
   "duration": 14,
   "niche": "Ceramiche artigianali",
   "product": "tazze fatte a mano",
   "businessType": "ecommerce"
  }
 },
 {
  "name": "Personal trainer",
  "input": {
   "goal": "vendite",
   "platform": "Instagram",
   "frequency": "3 post settimana",
   "tone": "diretto",
   "experience": "principiante",
   "duration": 14,
   "niche": "Personal trainer",
   "product": "percorso di allenamento di 12 settimane",
   "businessType": "professionista"
  }
 },
 {
  "name": "Template digitali per creator",
  "input": {
   "goal": "vendite",
   "platform": "Instagram",
   "frequency": "3 post settimana",
   "tone": "diretto",
   "experience": "principiante",
   "duration": 14,
   "niche": "Template digitali per creator",
   "product": "planner Notion per creator",
   "businessType": "creator"
  }
 }
];

const list = (fields) => Object.entries(fields).map(([k, v]) => `- ${k}: ${v}`).join("\n");

async function main() {
  const simulate = process.argv.includes("--simulate");
  const capMicro = Number(process.env.PD_TRIAL_CAP_MICRO || 100000); // 0,10 EUR per strumento: 5 strumenti = 0,50 EUR
  if (!Number.isInteger(capMicro) || capMicro < 1 || capMicro > 500000) throw new Error("PD_TRIAL_CAP_MICRO non valido (1..500000)");
  let config, provider;
  if (simulate) {
    config = loadAiConfig({ PD_AI_ENABLED: "true", OPENAI_API_KEY: "simulato", PD_AI_MODEL: "simulato", PD_AI_PRICE_IN_MICRO_PER_MTOK: "250000", PD_AI_PRICE_OUT_MICRO_PER_MTOK: "2000000" });
    provider = createSimulatedProvider((req) => { const m = /"([A-Za-z0-9_.]+)": ?/u.exec(req.user); return JSON.stringify({ fields: {} }); });
  } else {
    if (process.env.PD_TRIAL_CONFIRM !== "yes") throw new Error("Collaudo a pagamento non confermato: imposta PD_TRIAL_CONFIRM=yes");
    if (process.env.VERCEL_ENV === "production") throw new Error("Rifiuto di girare in produzione");
    config = loadAiConfig({ ...process.env, PD_AI_ENABLED: "true" });
    provider = createOpenAiProvider(config.apiKey);
  }
  const cases = CASES.map((c) => {
    const { brief, local } = build(c.input);
    const fields = collectFields(local, SELECTORS, AI_SPEC.maxFields);
    const body = parsePolishBody({ brief, fields }, AI_SPEC);
    if (!body) throw new Error("Brief non valido: " + c.name);
    return { name: c.name, local: () => list(fields), render: (r) => list(r), run: (budget, p) => runPolish({ spec: AI_SPEC, body, config, provider: p, budget }) };
  });
  const report = await runTrial({ cases, provider, capMicro, config });
  const md = trialMarkdown(AI_SPEC.tool, config, report);
  const out = process.env.PD_TRIAL_OUT || path.join(root, "trial-output", `${AI_SPEC.tool}${simulate ? "-simulato" : ""}.md`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, md);
  console.log(`Collaudo ${AI_SPEC.tool}: ${report.providerCalls} chiamate, speso ${(report.spentMicro / 1e6).toFixed(4)} EUR su tetto ${(report.capMicro / 1e6).toFixed(2)} EUR, bloccate dal tetto: ${report.stoppedByCap}. Rapporto: ${out}`);
}
main().catch((e) => { console.error(String(e.message || e)); process.exit(1); });
