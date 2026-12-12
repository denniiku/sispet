const fs = require("fs");
const path = require("path");

const DAZZLE_DIR = path.resolve(__dirname, "..");
const SISPET_DIR = "C:\\projects\\sispet";
const DICT_PATH = path.join(__dirname, "translations_id.js");
const API_KEY = (process.env.GEMINI_API_KEY || "").trim();
let ACTIVE_MODEL = "gemini-flash-latest";

const CORE_SEED = {
  "Dazzle Petfood": "Dazzle Petfood",
  "SISPet": "SISPet",
  "Pet Food": "Pakan Hewan",
  "Dry Food": "Pakan Kering (Dry Food)",
  "Soft Food": "Pakan Lunak (Soft Food)",
  "For Dogs": "Untuk Anjing",
  "For Cats": "Untuk Kucing",
  "Manufacturing & Ingredients": "Produksi & Komposisi Bahan",
  "Introduction": "Profil & Pengenalan",
  "Contact Us": "Hubungi Kami",
  "Shop": "Katalog Produk",
  "Ingredients": "Komposisi Bahan",
  "Guaranteed Analysis": "Analisis Nutrisi Terjamin",
  "Feeding Guide": "Panduan Pemberian Pakan",
  "Crude Protein": "Protein Kasar",
  "Crude Fat": "Lemak Kasar",
  "Crude Fiber": "Serat Kasar",
  "Moisture": "Kadar Air",
  "Brochures : Dazzle": "Brochures : Dazzle",
  "Open Page ->": "Buka Halaman ->",
  "Enlarge Image": "Perbesar Gambar"
};

const SKIP_TAGS = new Set(["SCRIPT","STYLE","NOSCRIPT","SVG","PATH","META","LINK","HEAD","TITLE","IFRAME","TEXTAREA","INPUT","SELECT","IMG","BR","HR"]);

function decodeEnt(s) {
  return String(s || "")
    .replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&gt;/gi, ">").replace(/&lt;/gi, "<");
}

function normLine(s) {
  return String(s || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}

function extractText(html) {
  const out = [];
  const bMatch = String(html || "").match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const body = bMatch ? bMatch[1] : html;
  const cleaned = body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, "");

  const re = /<(\/?)([a-zA-Z0-9\-]+)([^>]*)>|([^<]+)/g;
  const stack = [{ skip: false }];
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    if (m[4] !== undefined) {
      if (!stack[stack.length - 1].skip) {
        const t = normLine(decodeEnt(m[4]));
        if (t.length >= 2 && t.length <= 1200 && /[a-zA-Z]{2,}|[\uAC00-\uD7AF]{2,}/.test(t) && !/^[0-9.,\s%+\-\/x×:]+$/i.test(t)) {
          out.push(t);
        }
      }
    } else if (!m[1]) {
      const tag = m[2].toUpperCase();
      const attrs = m[3] || "";
      const skip = SKIP_TAGS.has(tag) || /\bnotranslate\b/i.test(attrs) || /\bid\s*=\s*["'](?:sp-topbar|sp-footer|dzbApp)["']/i.test(attrs);
      stack.push({ skip: stack[stack.length - 1].skip || skip });
    } else if (stack.length > 1) {
      stack.pop();
    }
  }
  return out;
}

function loadDict() {
  const base = Object.assign({}, CORE_SEED);
  if (!fs.existsSync(DICT_PATH)) return base;
  try {
    const raw = fs.readFileSync(DICT_PATH, "utf8");
    const i = raw.indexOf("{");
    const j = raw.lastIndexOf("}");
    if (i !== -1 && j !== -1) return Object.assign(base, JSON.parse(raw.substring(i, j + 1)));
  } catch (e) {}
  return base;
}

function saveDict(dict) {
  fs.writeFileSync(DICT_PATH, "// Auto-generated SISPet & Dazzle Petfood Indonesian Dictionary (Step 4/4)\nwindow.SP_TRANSLATIONS_ID = " + JSON.stringify(dict, null, 2) + ";\n", "utf8");
}

async function fetchTimeout(url, opts, ms = 45000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); }
  finally { clearTimeout(timer); }
}

async function resolveModel() {
  const cands = ["gemini-flash-latest", "gemini-3-flash-preview", "gemini-3-flash", "gemini-flash-lite-latest", "gemini-2.0-flash"];
  for (const c of cands) {
    try {
      const r = await fetchTimeout(`https://generativelanguage.googleapis.com/v1beta/models/${c}:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: 'Return JSON: {"ok":"ya"}' }] }],
          generationConfig: { temperature: 0, maxOutputTokens: 24, responseMimeType: "application/json" }
        })
      }, 15000);
      if (r.ok) {
        console.log(`[Model Verified] ${c} (HTTP 200 OK)`);
        return c;
      }
    } catch (e) {}
  }
  throw new Error("No available Gemini model responded with HTTP 200.");
}

async function translateBatch(batch, retry = 0) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${ACTIVE_MODEL}:generateContent?key=${API_KEY}`;
  const inputObj = {};
  batch.forEach((s, idx) => { inputObj[String(idx)] = s; });

  const prompt = `Translate the following JSON object of petfood & general pet care strings (keys "0" to "${batch.length - 1}") into natural, professional Bahasa Indonesia ("id") for petfood partners, retailers, and pet owners in Indonesia.
Rules:
1. Keep brand proper nouns unchanged: "*SC", "SISTAR COMPANY", "SISPet", "PT. SISTAR Indonesia", "Dazzle Petfood", "Dazzle".
2. Use natural Indonesian pet nutrition terms (e.g., "pakan kering", "pakan basah", "pakan lunak", "Protein Kasar", "Lemak Kasar", "Kadar Air", "hewan kesayangan"). Translate Korean text cleanly into Bahasa Indonesia if present.
3. Return ONLY a valid JSON object mapping each key ("0", "1", ...) directly to its Indonesian translation.
Input:
` + JSON.stringify(inputObj);

  const res = await fetchTimeout(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.15, maxOutputTokens: 8192, responseMimeType: "application/json" }
    })
  }, 50000);

  if (res.status === 429 && retry < 3) {
    const wait = (retry + 1) * 12;
    process.stdout.write(`[429 wait ${wait}s]... `);
    await new Promise(r => setTimeout(r, wait * 1000));
    return translateBatch(batch, retry + 1);
  }
  if (!res.ok) {
    const errTxt = await res.text();
    throw new Error(`HTTP ${res.status}: ${errTxt.substring(0, 100)}`);
  }
  const data = await res.json();
  let txt = (data.candidates?.[0]?.content?.parts?.[0]?.text || "{}").trim();
  txt = txt.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  return JSON.parse(txt);
}

async function main() {
  const dict = loadDict();
  saveDict(dict);

  const htmlFiles = fs.readdirSync(DAZZLE_DIR).filter(f => f.toLowerCase().endsWith(".html") && f.toLowerCase() !== "brochure.html");
  const unique = [];
  const seen = new Set();

  for (const f of htmlFiles) {
    const html = fs.readFileSync(path.join(DAZZLE_DIR, f), "utf8");
    for (const s of extractText(html)) {
      if (!seen.has(s)) { seen.add(s); unique.push(s); }
    }
  }
  if (fs.existsSync(path.join(SISPET_DIR, "index.html"))) {
    const sHtml = fs.readFileSync(path.join(SISPET_DIR, "index.html"), "utf8");
    for (const s of extractText(sHtml)) {
      if (!seen.has(s)) { seen.add(s); unique.push(s); }
    }
  }

  const missing = unique.filter(s => !dict[s]);
  console.log(`Scanned HTML: ${htmlFiles.length + 1} | Unique Strings: ${unique.length} | Cached: ${unique.length - missing.length} | Missing: ${missing.length}`);

  if (missing.length > 0 && API_KEY) {
    ACTIVE_MODEL = await resolveModel();
    const batches = [];
    let cur = [];
    let curLen = 0;
    for (const s of missing) {
      if (cur.length >= 25 || (cur.length > 0 && curLen + s.length > 4200)) {
        batches.push(cur);
        cur = [];
        curLen = 0;
      }
      cur.push(s);
      curLen += s.length;
    }
    if (cur.length > 0) batches.push(cur);

    for (let i = 0; i < batches.length; i++) {
      const b = batches[i];
      process.stdout.write(`  -> Batch ${i + 1}/${batches.length} (${b.length} items)... `);
      try {
        const res = await translateBatch(b);
        let saved = 0;
        for (let j = 0; j < b.length; j++) {
          const v = res[String(j)];
          if (typeof v === "string" && v.trim()) { dict[b[j]] = v.trim(); saved++; }
        }
        saveDict(dict);
        console.log(`SAVED (+${saved}/${b.length})`);
      } catch (e) {
        console.log(`ERROR (${e.message})`);
        if (String(e.message).includes("429")) break;
      }
      if (i + 1 < batches.length) await new Promise(r => setTimeout(r, 900));
    }
  } else if (missing.length > 0 && !API_KEY) {
    console.log("[INFO] GEMINI_API_KEY not set in env; seeded dictionary saved and ready.");
  }

  if (fs.existsSync(SISPET_DIR)) {
    fs.copyFileSync(DICT_PATH, path.join(SISPET_DIR, "translations_id.js"));
  }
}

main();