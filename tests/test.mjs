import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { JSDOM } from "jsdom";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");

function extractDict(source) {
  const marker = "const I18N = {";
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, "I18N dictionary not found");
  let i = source.indexOf("{", start);
  let depth = 0;
  let inString = null;
  for (let pos = i; pos < source.length; pos += 1) {
    const ch = source[pos];
    const prev = source[pos - 1];
    if (inString) {
      if (ch === inString && prev !== "\\") inString = null;
      continue;
    }
    if (ch === '"' || ch === "'") { inString = ch; continue; }
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return new Function("return (" + source.slice(i, pos + 1) + ")")();
    }
  }
  throw new Error("Unbalanced dictionary");
}

const dict = extractDict(html);

function boot({ storage = {}, url = "https://example.test/", lang = "fr-FR" } = {}) {
  const dom = new JSDOM(html, {
    url,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(window) {
      Object.defineProperty(window.navigator, "language", { value: lang, configurable: true });
      Object.defineProperty(window.navigator, "languages", { value: [lang], configurable: true });
      Object.entries(storage).forEach(([k, v]) => window.localStorage.setItem(k, v));
      window.__ticks = [];
      window.__downloads = [];
      window.Blob = function (parts, options) {
        const content = parts.join("");
        window.__downloads.push({ content, type: (options && options.type) || "" });
        this.size = content.length;
        this.type = (options && options.type) || "";
      };
      window.URL.createObjectURL = () => "blob:test";
      window.URL.revokeObjectURL = () => {};
      window.setInterval = (fn) => {
        window.__ticks.push(fn);
        return window.__ticks.length;
      };
      window.clearInterval = () => {};
    }
  });
  return dom;
}

test("index.html is self-contained and framed as a simulation", () => {
  assert.ok(html.includes('<html lang="fr">'));
  assert.ok(html.includes('Content-Security-Policy'));
  assert.ok(html.includes("Ceci n'est pas un placement"));
  assert.ok(html.includes('name="viewport"'));
  assert.ok(!/<script\s+src=/i.test(html), "no external script allowed");
  assert.ok(!/<link[^>]+stylesheet/i.test(html), "no external stylesheet allowed");
  assert.ok(!/\son\w+\s*=\s*"/i.test(html), "no inline event handlers");
  assert.ok(html.length > 30000);
});

test("every translation key exists in both languages", () => {
  const fr = Object.keys(dict.fr).sort();
  const en = Object.keys(dict.en).sort();
  assert.deepEqual(fr, en, "fr/en key sets must match");
  assert.ok(fr.length > 100);
});

test("every data-i18n key used in markup is translated", () => {
  const used = new Set();
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) used.add(m[1]);
  assert.ok(used.size > 80);
  for (const key of used) {
    assert.ok(dict.fr[key] !== undefined, `missing fr translation: ${key}`);
    assert.ok(dict.en[key] !== undefined, `missing en translation: ${key}`);
    assert.ok(dict.fr[key].length > 0, `empty fr translation: ${key}`);
    assert.ok(dict.en[key].length > 0, `empty en translation: ${key}`);
  }
});

test("every log key referenced in the script is translated", () => {
  const used = new Set();
  for (const m of html.matchAll(/addLog\("([^"]+)"/g)) used.add(m[1]);
  assert.ok(used.size >= 15);
  for (const key of used) {
    assert.ok(dict.fr[key] !== undefined, `missing fr log key: ${key}`);
    assert.ok(dict.en[key] !== undefined, `missing en log key: ${key}`);
  }
});

test("every element id read by the script exists in the document", () => {
  const ids = new Set();
  for (const m of html.matchAll(/\$\("([^"]+)"\)/g)) ids.add(m[1]);
  for (const m of html.matchAll(/getElementById\("([^"]+)"\)/g)) ids.add(m[1]);
  assert.ok(ids.size > 30);
  const dom = new JSDOM(html);
  for (const id of ids) {
    assert.ok(dom.window.document.getElementById(id), `missing element id: ${id}`);
  }
});

test("no third-party network origins are referenced", () => {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const allowed = new Set(["elbrirchi47-cmd.github.io", "github.com", "opensource.org", "schema.org", "www.w3.org"]);
  for (const node of doc.querySelectorAll("[src], [href]")) {
    const raw = node.getAttribute("src") || node.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(raw)) continue;
    const host = new URL(raw).host;
    assert.ok(allowed.has(host), `unexpected third-party host: ${host}`);
  }
});

test("page boots without errors and renders French by default", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  assert.equal(doc.documentElement.lang, "fr");
  assert.match(doc.title, /Simulateur Connecté Illimité/);
  assert.equal(doc.getElementById("m-cycles").textContent, "0");
  assert.ok(doc.getElementById("log-box").textContent.length > 0);
  assert.equal(doc.querySelectorAll(".log-entry").length, 1);
  assert.ok(window.__ticks.length >= 1, "simulation loop started");
  assert.equal(doc.getElementById("mode-sim").getAttribute("aria-pressed"), "true");
  assert.ok(doc.querySelector(".real-only").classList.contains("hidden"));
});

test("simulation produces tokens and converts them", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  for (let i = 0; i < 3; i += 1) window.__ticks[0]();
  assert.equal(doc.getElementById("m-cycles").textContent, "3");
  assert.notEqual(doc.getElementById("m-tokens").textContent, "0,0000");

  doc.getElementById("convert-btn").dispatchEvent(new window.Event("click"));
  assert.equal(doc.getElementById("m-tokens").textContent, "0,0000");
  assert.notEqual(doc.getElementById("m-eur").textContent, "0,00 €");
});

test("pause and resume toggle the status", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.getElementById("toggle-btn").dispatchEvent(new window.Event("click"));
  assert.equal(doc.getElementById("status-text").textContent, "Arrêté");
  assert.equal(doc.getElementById("toggle-btn").textContent, "Reprendre");
  doc.getElementById("toggle-btn").dispatchEvent(new window.Event("click"));
  assert.equal(doc.getElementById("status-text").textContent, "En cours");
});

test("the two modes switch the visible panels", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;

  doc.getElementById("mode-real").dispatchEvent(new window.Event("click"));
  assert.ok(doc.querySelector(".real-only").className.indexOf("hidden") === -1);
  doc.querySelectorAll(".sim-only").forEach((node) => assert.ok(node.classList.contains("hidden")));
  assert.equal(doc.getElementById("mode-real").getAttribute("aria-pressed"), "true");
  assert.match(doc.getElementById("mode-desc").textContent, /Mode réel/);
  assert.match(doc.getElementById("disc-body").textContent, /Mode réel/);
  assert.equal(doc.getElementById("real-chain").textContent, "—");

  doc.getElementById("mode-sim").dispatchEvent(new window.Event("click"));
  assert.ok(doc.querySelector(".real-only").classList.contains("hidden"));
  doc.querySelectorAll(".sim-only").forEach((node) => assert.ok(!node.classList.contains("hidden")));
  assert.match(doc.getElementById("mode-desc").textContent, /Mode simulation/);
});

test("language switch translates the interface and the log", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.querySelector('.lang-btn[data-lang="en"]').dispatchEvent(new window.Event("click"));
  assert.equal(doc.documentElement.lang, "en");
  assert.match(doc.title, /Unlimited Connected Simulator/);
  assert.equal(doc.getElementById("m.cycles") === null, true);
  assert.match(doc.getElementById("status-text").textContent, /Running/);
  assert.match(doc.querySelector(".hero h1").textContent, /without risking/);
  assert.match(doc.getElementById("log-box").textContent, /Interface ready/);
  assert.equal(doc.querySelector('.lang-btn[data-lang="en"]').getAttribute("aria-pressed"), "true");
});

test("restores a persisted session and sanitises corrupted values", () => {
  const payload = JSON.stringify({
    v: 2,
    sim: {
      cycles: 42,
      tokens: 3.5,
      rate: 2,
      tier: 4,
      eur: 10,
      running: false,
      config: { basePrice: 2, coeff: 0.1, threshold: 3, profile: "step", autoConvert: true },
      logs: [{ time: "10:00:00", key: "log.paused", params: null }]
    }
  });
  const dom = boot({ storage: { sim_unlimited_wallet_v2: payload } });
  const doc = dom.window.document;
  assert.equal(doc.getElementById("m-cycles").textContent, "42");
  assert.equal(doc.getElementById("status-text").textContent, "Arrêté");
  assert.equal(doc.getElementById("cfg-base").value, "2");
  assert.equal(doc.getElementById("m-tier").textContent, "4");

  const broken = JSON.stringify({ sim: { cycles: "abc", tokens: -5, rate: null, logs: "nope" } });
  const dom2 = boot({ storage: { sim_unlimited_wallet_v2: broken } });
  const d2 = dom2.window.document;
  assert.equal(d2.getElementById("m-cycles").textContent, "0");
  assert.equal(d2.getElementById("m-tokens").textContent, "0,0000");
});

test("scout model computes reach, participants and value", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.getElementById("sc-n").value = "100";
  doc.getElementById("sc-i").value = "10";
  doc.getElementById("sc-c").value = "10";
  doc.getElementById("sc-v").value = "5";
  doc.getElementById("sc-v").dispatchEvent(new window.Event("input"));
  assert.equal(doc.getElementById("sc-reach").textContent, "1\u202f000".replace("\u202f", "\u202f"));
  assert.equal(doc.getElementById("sc-joined").textContent, "100");
  assert.equal(doc.getElementById("sc-value").textContent, "500 €");
  assert.equal(doc.getElementById("sc-per").textContent, "5,00 €");
});

test("wallet connect falls back gracefully without a provider", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.getElementById("connect-wallet-btn").dispatchEvent(new window.Event("click"));
  assert.match(doc.getElementById("log-box").textContent, /aucun fournisseur/i);
  assert.match(doc.getElementById("wallet-hint").textContent, /Aucun wallet détecté/);
  assert.ok(doc.getElementById("wallet-details").classList.contains("hidden"));
});

test("logs escape user-controlled wallet errors", () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  window.ethereum = {
    request: () => Promise.reject(new Error("<img src=x onerror=alert(1)>")),
    on: () => {}
  };
  doc.getElementById("connect-wallet-btn").dispatchEvent(new window.Event("click"));
  return new Promise((resolve) => setTimeout(resolve, 20)).then(() => {
    const box = doc.getElementById("log-box");
    assert.equal(box.querySelector("img"), null, "injected markup must be escaped");
    assert.match(box.textContent, /connexion refusée/i);
  });
});

test("real mode reads on-chain data in read-only mode", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  const calls = [];
  window.ethereum = {
    request: async ({ method, params }) => {
      calls.push(method);
      if (method === "eth_requestAccounts") return ["0x1234567890abcdef1234567890abcdef12345678"];
      if (method === "eth_chainId") return "0x1";
      if (method === "eth_getBalance") return "0xde0b6b3a7640000";
      if (method === "eth_blockNumber") return "0x10";
      return null;
    },
    on: () => {}
  };

  doc.getElementById("connect-wallet-btn").dispatchEvent(new window.Event("click"));
  await new Promise((r) => setTimeout(r, 20));
  doc.getElementById("mode-real").dispatchEvent(new window.Event("click"));
  await new Promise((r) => setTimeout(r, 20));

  assert.equal(doc.getElementById("real-chain").textContent, "Ethereum Mainnet");
  assert.equal(doc.getElementById("real-block").textContent, "16");
  assert.equal(doc.getElementById("real-balance").textContent, "1 ETH");
  assert.match(doc.getElementById("real-address").textContent, /0x1234/);
  assert.ok(calls.includes("eth_getBalance"));
  assert.ok(!calls.includes("eth_sendTransaction"), "must never send a transaction");
  assert.ok(!calls.includes("personal_sign"), "must never request a signature");
});

/* ---------- générateur de cycles (simulation) ---------- */

const click = (window, id) => window.document.getElementById(id).dispatchEvent(new window.Event("click"));
const settle = () => new Promise((r) => setTimeout(r, 20));

test("cycle generator hashes the seed exactly like SHA-256", async () => {
  const { createHash } = await import("node:crypto");
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  const seed = doc.getElementById("gen-seed").value;
  const expected = createHash("sha256").update(seed).digest("hex").slice(0, 12);
  assert.equal(doc.getElementById("gen-fingerprint").textContent, expected);
});

test("cycle identifiers are deterministic for the same seed and index", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  click(window, "gen-run");
  await settle();
  const first = [...doc.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  assert.equal(first.length, 5);
  click(window, "gen-run");
  await settle();
  const second = [...doc.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  assert.deepEqual(second, first);

  const other = boot();
  click(other.window, "gen-run");
  await settle();
  const third = [...other.window.document.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  assert.deepEqual(third, first, "same seed must reproduce the same identifiers across sessions");
});

test("a different public seed yields different identifiers", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  click(window, "gen-run");
  await settle();
  const base = [...doc.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  doc.getElementById("gen-seed").value = "autre-graine-publique";
  click(window, "gen-run");
  await settle();
  const changed = [...doc.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  assert.equal(changed.length, base.length);
  changed.forEach((id, i) => assert.notEqual(id, base[i]));
});

test("cycle identifiers are simulation labels, never wallet addresses or keys", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  click(window, "gen-run");
  await settle();
  const ids = [...doc.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  assert.ok(ids.length > 0);
  for (const id of ids) {
    assert.match(id, /^sim1[0-9a-f]{38}$/);
    assert.ok(!/^0x/i.test(id), "must not look like an EVM address");
  }
  const text = doc.body.textContent.toLowerCase();
  assert.ok(!text.includes("privatekey"));
  assert.ok(!text.includes("clé privée réelle"));
  assert.ok(!/mnemonic|seed phrase|12 words/.test(text));
  assert.ok(!html.includes("eth_sign"));
  assert.ok(!html.includes("personal_sign"));
});

test("the cycle count stays bounded between 1 and 50", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.getElementById("gen-count").value = "999";
  click(window, "gen-run");
  await settle();
  assert.equal(doc.querySelectorAll("#gen-list .gen-row").length, 50);
  doc.getElementById("gen-count").value = "-4";
  click(window, "gen-run");
  await settle();
  assert.equal(doc.querySelectorAll("#gen-list .gen-row").length, 1);
});

test("clearing the generator removes every row and resets the totals", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  click(window, "gen-run");
  await settle();
  assert.ok(doc.querySelectorAll("#gen-list .gen-row").length > 0);
  click(window, "gen-clear");
  await settle();
  assert.equal(doc.querySelectorAll("#gen-list .gen-row").length, 0);
  assert.equal(doc.getElementById("gen-count-out").textContent, "0");
});

test("the explanation shows the exact message and digest of cycle 1", async () => {
  const { createHash } = await import("node:crypto");
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  const seed = doc.getElementById("gen-seed").value;
  const message = seed + "|cycle|1";
  assert.equal(doc.getElementById("gen-ex-message").textContent, message);
  assert.equal(
    doc.getElementById("gen-ex-hash").textContent,
    createHash("sha256").update(message).digest("hex")
  );
});

test("the cycle CSV export lists every generated cycle", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.getElementById("gen-count").value = "3";
  click(window, "gen-run");
  await settle();
  const ids = [...doc.querySelectorAll("#gen-list .gen-id")].map((n) => n.textContent);
  click(window, "gen-export-csv");
  await settle();
  assert.equal(window.__downloads.length, 1);
  const csv = window.__downloads[0].content;
  const lines = csv.trim().split("\n");
  assert.equal(lines[0], "cycle,identifiant,capital_fictif_eur");
  assert.equal(lines.length, 4);
  ids.forEach((id, i) => assert.ok(lines[i + 1].includes(id), "csv must contain " + id));
  assert.match(lines[1], /^1,sim1[0-9a-f]{38},\d+\.\d{2}$/);
});

test("the cycle JSON export is valid and flagged as a simulation", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  doc.getElementById("gen-count").value = "2";
  click(window, "gen-run");
  await settle();
  click(window, "gen-export-json");
  await settle();
  assert.equal(window.__downloads.length, 1);
  const payload = JSON.parse(window.__downloads[0].content);
  assert.equal(payload.simulation, true);
  assert.match(payload.avertissement, /fictif/i);
  assert.equal(payload.cycles.length, 2);
  payload.cycles.forEach((row) => assert.match(row.identifiant, /^sim1[0-9a-f]{38}$/));
});

test("exporting before generating logs a message instead of downloading", async () => {
  const dom = boot();
  const { window } = dom;
  const doc = window.document;
  click(window, "gen-export-csv");
  await settle();
  assert.equal(window.__downloads.length, 0);
  assert.match(doc.getElementById("log-box").textContent, /Aucun cycle à exporter/);
});
