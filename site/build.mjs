#!/usr/bin/env node
import { submissionsOnline } from "./lib/submission-settings.mjs";
// Build the QIQCOP Zoo static site from database/problems_json/*.json into dist/.
//
//   node site/build.mjs            # build into <repo>/dist
//   node site/build.mjs --out DIR  # build somewhere else
//
// The build validates every record and fails loudly on a malformed JSON
// record, unsupported text-mode TeX, an unknown field or topic or the wrong
// number of them, unresolved citations, unlabeled equations, or a TeX file in
// database/problems_tex that is missing or disagrees with its JSON record.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { parseTexRecord, renderRecord, STATUSES, slug, TexError } from "./lib/tex.mjs";
import { validateRecordShape, canonicalJson, recordDifferences, RecordError } from "./lib/record.mjs";
import { loadTaxonomy } from "./lib/taxonomy.mjs";
import { distinctQuestionCounts, validateRecordIdentities, metadataToMainProblem, ULID_PATTERN } from "./lib/metadata.mjs";
import { buildCompatibility, legacyTagIndex, redirect } from "./lib/compatibility.mjs";
import fieldAliases from "../shared/field-aliases.json" with { type: "json" };
import { loadMergedProblems } from "./lib/merged-problems.mjs";
import {
  renderHome, renderProblemPage, renderDirectory, renderTagsIndex, renderTagPage, byRecentEdit,
  renderAbout, renderContribute, renderProgressContribute, renderRandomPage, renderNotFound
} from "./lib/render.mjs";

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.dirname(siteDir);
const config = JSON.parse(fs.readFileSync(path.join(siteDir, "config.json"), "utf8"));
const databaseDir = path.join(repoRoot, config.databasePath);
const texDir = path.join(repoRoot, config.texPath);
const tagsPath = path.join(repoRoot, "database", "tags.json");
const legacy = JSON.parse(fs.readFileSync(path.join(repoRoot, "database", "legacy-routes.json"), "utf8"));

// Short content hashes so browsers refetch changed assets (favicons are cached aggressively).
const assetVersion = (name) => createHash("sha256").update(fs.readFileSync(path.join(siteDir, "assets", name))).digest("hex").slice(0, 8);
config.assetVersions = { favicon: assetVersion("favicon.svg"), styles: assetVersion("styles.css"), app: assetVersion("app.js"), formMath: assetVersion("form-math.js") };
config.assetVersions.progress = createHash("sha256").update(fs.readFileSync(path.join(siteDir, "assets/progress-form.mjs"))).update(fs.readFileSync(path.join(repoRoot, "shared/progress-sources.mjs"))).update(fs.readFileSync(path.join(siteDir, "assets/form-math.js"))).digest("hex").slice(0, 8);
config.stylesheet = fs.readFileSync(path.join(siteDir, "assets/styles.css"), "utf8");

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const outDir = outIndex >= 0 ? path.resolve(args[outIndex + 1]) : path.join(repoRoot, "dist");
const today = new Date().toISOString().slice(0, 10);

const write = (relative, content) => {
  const target = path.join(outDir, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};

// ---------------------------------------------------------------------------
// Load and validate records
// ---------------------------------------------------------------------------

// The taxonomy: fields and topics. Pages live at tag/<slug>/ for both kinds,
// so every name needs a distinct slug.
const taxonomy = loadTaxonomy(tagsPath);
{
  const slugs = new Map();
  for (const name of [...taxonomy.fields, ...taxonomy.topics]) {
    const key = slug(name);
    if (slugs.has(key)) throw new Error(`database/tags.json: "${name}" and "${slugs.get(key)}" share the URL slug ${key}`);
    slugs.set(key, name);
  }
}

// Creation and last-edit times from git history, to the second. The history
// of a record is the history of its TeX file, which has accompanied the
// record since the zoo's TeX-only days and is regenerated on every content
// change; it is followed across renames, and a pure rename is not an edit.
// Files that are not committed yet fall back to their modification time.
const toPosix = (value) => value.split(path.sep).join("/");
const gitHistory = (relativePath) => {
  const output = execFileSync("git", ["log", "--follow", "--format=%x1e%H%x09%at", "--name-status", "--", toPosix(relativePath)], {
    cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"]
  });
  const commits = [];
  for (const chunk of output.split("\x1e")) {
    const lines = chunk.split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) continue;
    const [hash, at] = lines[0].split("\t");
    if (!/^[0-9a-f]{40}$/.test(hash ?? "")) continue;
    const status = lines.slice(1).find((line) => /^[A-Z]/.test(line)) ?? "";
    if (/^R100\b/.test(status)) continue;
    commits.push({ hash, at: new Date(Number(at) * 1000).toISOString() });
  }
  return commits;
};
const gitDates = (historyPath, fallbackPath) => {
  const fromMtime = () => {
    const stamp = fs.statSync(path.join(repoRoot, fallbackPath)).mtime.toISOString();
    return { created: stamp.slice(0, 10), updated: stamp.slice(0, 10), createdAt: stamp, updatedAt: stamp, revisions: 0, tracked: false };
  };
  try {
    const stamps = gitHistory(historyPath).map((commit) => commit.at);
    if (stamps.length === 0) return fromMtime();
    const updatedAt = stamps[0];
    const createdAt = stamps[stamps.length - 1];
    return { created: createdAt.slice(0, 10), updated: updatedAt.slice(0, 10), createdAt, updatedAt, revisions: stamps.length, tracked: true };
  } catch {
    return fromMtime();
  }
};

const readJson = (filePath, name) => {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    throw new RecordError(`${name}: invalid JSON (${error.message})`);
  }
};

const jsonFiles = fs.readdirSync(databaseDir).filter((name) => name.endsWith(".json")).sort();
const strayTex = new Set(fs.readdirSync(texDir).filter((name) => name.endsWith(".tex")));
const metadataManifest = readJson(path.join(repoRoot, "database", "metadata.json"), "database/metadata.json");
const actorRegistry = readJson(path.join(repoRoot, "database", "actors.json"), "database/actors.json");
if (actorRegistry.schema !== "qiqcop-zoo/actors/1" || !Array.isArray(actorRegistry.actors)) throw new RecordError("Invalid database/actors.json");
const actorIds = new Set();
for (const actor of actorRegistry.actors) {
  if (actor.type !== "Actor" || !ULID_PATTERN.test(actor.id) || actorIds.has(actor.id)) throw new RecordError(`Invalid or duplicate Actor ID: ${actor.id}`);
  actorIds.add(actor.id);
}
if (metadataManifest.schema !== "qiqcop-zoo/metadata/1" || !metadataManifest.mappings || !actorIds.has(metadataManifest.actorId)) throw new RecordError("Invalid database/metadata.json or missing migration actor");
const records = [];
const errors = [];
for (const name of jsonFiles) {
  const filePath = path.join(databaseDir, name);
  try {
    const stored = validateRecordShape(readJson(filePath, name), name);
    if (`${stored.id}.json` !== name) throw new RecordError(`${name}: file name does not match the record ID ${stored.id}`);
    if (!actorIds.has(stored.metadata.createdBy)) throw new RecordError(`${name}: metadata.createdBy has no Actor in database/actors.json`);
    const pinnedIdentity = metadataManifest.mappings[stored.id];
    if (pinnedIdentity && pinnedIdentity.ulid !== stored.ulid) throw new RecordError(`${name}: permanent ULID disagrees with database/metadata.json`);
    const record = renderRecord(stored, { taxonomy, fileName: name });
    record.ulid = stored.ulid;
    record.aliases = stored.aliases;
    record.metadata = stored.metadata;
    record.storedRecord = stored;

    // The TeX companion must exist and carry the same content.
    const texName = `${stored.id}.tex`;
    const texPath = path.join(texDir, texName);
    const fix = `run: node scripts/sync-tex.mjs ${stored.id}`;
    if (!fs.existsSync(texPath)) throw new RecordError(`${name}: ${config.texPath}/${texName} is missing; ${fix}`);
    const sourceTex = fs.readFileSync(texPath, "utf8");
    let fromTex;
    try {
      fromTex = parseTexRecord(sourceTex, { fileName: texName, taxonomy });
    } catch (error) {
      throw new RecordError(`${name}: ${config.texPath}/${texName} cannot be parsed (${error.message}); ${fix}`);
    }
    const differences = recordDifferences(stored, fromTex);
    if (differences.length) throw new RecordError(`${name}: ${config.texPath}/${texName} disagrees with the JSON record in ${differences.join(", ")}; ${fix}`);
    strayTex.delete(texName);

    record.sourceTex = sourceTex;
    record.sha256 = createHash("sha256").update(canonicalJson(stored)).digest("hex");
    record.dates = gitDates(path.relative(repoRoot, texPath), path.relative(repoRoot, filePath));
    records.push(record);
  } catch (error) {
    errors.push(error instanceof TexError || error instanceof RecordError ? error.message : `${name}: ${error.stack}`);
  }
}
for (const name of strayTex) {
  errors.push(`${config.texPath}/${name} has no JSON record in ${config.databasePath}; import it with node scripts/import-problems.mjs or delete it`);
}
if (errors.length) {
  console.error(`Build failed with ${errors.length} invalid record(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
validateRecordIdentities(records.map((record) => record.storedRecord));
const merges = loadMergedProblems(repoRoot, records.map((record) => record.storedRecord));
const seen = new Map();
for (const record of records) {
  if (seen.has(record.id)) errors.push(`duplicate ID ${record.id} in ${seen.get(record.id)} and ${record.file}`);
  seen.set(record.id, record.file);
}
if (errors.length) {
  console.error(`Build failed:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
records.splice(0, records.length, ...byRecentEdit(records));

// ---------------------------------------------------------------------------
// Derived data
// ---------------------------------------------------------------------------

for (const record of records) {
  const questionId = record.metadata.equivalentToProblemId ?? record.ulid;
  record.equivalentRecords = records.filter((other) => other.id !== record.id && (other.metadata.equivalentToProblemId ?? other.ulid) === questionId).map((other) => ({ id: other.id, title: other.title.text }));
}
const stats = { distinctQuestions: distinctQuestionCounts(records), total: records.length, unsolved: 0, solved: 0, references: 0, equations: 0 };
const fieldCounts = new Map();
const topicCounts = new Map();
for (const record of records) {
  stats[record.statusSlug] += 1;
  stats.references += record.references.length;
  stats.equations += record.equations.length;
  for (const name of record.fields) fieldCounts.set(name, (fieldCounts.get(name) ?? 0) + 1);
  for (const name of record.topics) topicCounts.set(name, (topicCounts.get(name) ?? 0) + 1);
}
const dates = {
  today,
  updated: records.reduce((latest, record) => (record.dates.updated > latest ? record.dates.updated : latest), "0000-00-00")
};
if (dates.updated === "0000-00-00") dates.updated = today;

// Show authored relationships in their recorded order. Fill up to six slots
// with topic matches, using field overlap to refine the score.
const recordsByUlid = new Map(records.map((record) => [record.ulid, record]));
const relatedFor = (record) => {
  const curated = record.metadata.relatedProblemIds.map((id) => recordsByUlid.get(id));
  const describe = (other) => {
    const sharedFields = record.fields.filter((name) => other.fields.includes(name));
    const sharedTopics = record.topics.filter((name) => other.topics.includes(name));
    const fieldUnion = new Set([...record.fields, ...other.fields]).size;
    const topicUnion = new Set([...record.topics, ...other.topics]).size;
    const score = (2 * sharedTopics.length + sharedFields.length) / (2 * topicUnion + fieldUnion);
    return { record: other, sharedFields, sharedTopics, score };
  };
  const available = 6 - curated.length;
  if (available <= 0) return curated.map(describe);
  const excluded = new Set([record, ...curated]);
  const suggestions = records
    .filter((other) => !excluded.has(other))
    .map(describe)
    .filter((item) => item.sharedTopics.length > 0)
    .sort((a, b) => b.score - a.score || b.sharedTopics.length - a.sharedTopics.length || a.record.title.text.localeCompare(b.record.title.text))
    .slice(0, available);
  return [...curated.map(describe), ...suggestions];
};
const relatedById = new Map(records.map((record) => [record.id, relatedFor(record)]));

const pools = {
  unsolved: records.filter((record) => record.statusSlug !== "solved"),
  solved: records.filter((record) => record.statusSlug === "solved")
};
if (pools.unsolved.length === 0 || pools.solved.length === 0) {
  throw new Error("The home page needs at least one unsolved and one solved problem");
}
const initial = { unsolved: pools.unsolved[0], solved: pools.solved[0] };
const randomPayload = `window.QIQCOP_RANDOM = ${JSON.stringify({ unsolved: pools.unsolved.map((r) => r.id), solved: pools.solved.map((r) => r.id) })};\n`;
config.assetVersions.random = createHash("sha256").update(randomPayload).digest("hex").slice(0, 8);

// ---------------------------------------------------------------------------
// Emit
// ---------------------------------------------------------------------------

// Clear the output directory without deleting the directory itself, so that
// attributes such as a Dropbox "ignored" flag on dist/ survive rebuilds.
fs.mkdirSync(outDir, { recursive: true });
for (const entry of fs.readdirSync(outDir)) fs.rmSync(path.join(outDir, entry), { recursive: true, force: true });

write("index.html", renderHome({ config, root: "", records, stats, fieldCounts, topicCounts, initial, dates }));
write("problems/index.html", renderDirectory({ config, root: "../", records, fieldCounts, topicCounts }));
write("tags/index.html", renderTagsIndex({ config, root: "../", taxonomy, fieldCounts, topicCounts }));
write("about/index.html", renderAbout({ config, root: "../", stats, dates }));
for (const [file, target] of [["LICENSE", "Apache-2.0.txt"], ["LICENSE-CONTENT", "CC-BY-4.0.txt"], ["NOTICE", "NOTICE.txt"], ["LICENSING.md", "scope.txt"]]) {
  write(`licenses/${target}`, fs.readFileSync(path.join(repoRoot, file), "utf8"));
}
write("contribute/index.html", renderContribute({ config, root: "../", taxonomy, fieldCounts, topicCounts }));
write("contribute/progress/index.html", renderProgressContribute({ config, root: "../../", records }));
write("404.html", renderNotFound({ config, root: "/" + config.siteUrl.replace(/^https?:\/\/[^/]+\/?/, "") }));
// Publish schemas at their canonical $id URLs, including relative payload references.
fs.cpSync(path.join(repoRoot, "contract/schema"), path.join(outDir, "contract/v1"), { recursive: true });

for (const record of records) {
  const root = "../../";
  write(`problem/${record.id}/index.html`, renderProblemPage({ record, config, root, related: relatedById.get(record.id), dates }));
  write(`problem/${record.id}/${record.id}.tex`, record.sourceTex);
  for (const alias of record.aliases) {
    if (alias === record.id) continue;
    const target = `../${record.id}/`;
    write(`problem/${alias}/index.html`, `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>Problem ${record.id}</title><link rel="canonical" href="${config.siteUrl.replace(/\/$/, "")}/problem/${record.id}/"><meta http-equiv="refresh" content="0;url=${target}"></head><body><a href="${target}">Open ${record.id}</a><script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script></body></html>\n`);
  }
}
for (const { record, target } of merges) {
  for (const alias of record.aliases) write(`problem/${alias}/index.html`, redirect(`${config.siteUrl.replace(/\/$/, "")}/problem/${target.id}/`, target.title));
}

// One page per field and per topic in use. A field page lists the topics of
// its problems, a topic page the fields of its problems.
for (const [kind, counts, key, otherKey] of [["field", fieldCounts, "fields", "topics"], ["topic", topicCounts, "topics", "fields"]]) {
  for (const [tag, count] of counts) {
    const tagged = records.filter((record) => record[key].includes(tag));
    if (tagged.length !== count) throw new Error(`${kind} count mismatch for ${tag}`);
    const related = new Map();
    for (const record of tagged) for (const name of record[otherKey]) related.set(name, (related.get(name) ?? 0) + 1);
    write(`tag/${slug(tag)}/index.html`, renderTagPage({ config, root: "../../", kind, tag, records: tagged, related }));
  }
}

for (const [pool, label] of [["unsolved", "unsolved"], ["solved", "solved"]]) {
  const ids = pools[pool].map((record) => ({ id: record.id, title: record.title.html }));
  write(`random/${pool}/index.html`, renderRandomPage({ config, root: "../../", pool, ids, label }));
}

// Assets
for (const asset of fs.readdirSync(path.join(siteDir, "assets"))) {
  const content = fs.readFileSync(path.join(siteDir, "assets", asset));
  write(`assets/${asset}`, asset === "progress-form.mjs" ? content.toString().replace('"../../shared/progress-sources.mjs"', '"./progress-sources.mjs"').replace('"./form-math.js"', `"./form-math.js?v=${config.assetVersions.formMath}"`) : content);
}
write("assets/progress-sources.mjs", fs.readFileSync(path.join(repoRoot, "shared/progress-sources.mjs")));
write(".nojekyll", "");
write("data/random.js", randomPayload);

// Client-side index for the random panels and search.
const indexEntries = records.map((record) => ({
  id: record.id,
  ulid: record.ulid,
  aliases: record.aliases,
  title: record.title.html,
  titleText: record.title.text,
  status: record.status,
  statusSlug: record.statusSlug,
  fields: record.fields,
  topics: record.topics,
  statement: record.statement.html,
  updated: record.dates.updated,
  updatedAt: record.dates.updatedAt,
  references: record.references.length,
  equations: record.equations.length
}));
write("data/index.js", `window.QIQCOP_INDEX = ${JSON.stringify({ generated: today, updated: dates.updated, problems: indexEntries })};\n`);
const historicalTags = legacyTagIndex(legacy);
write("data/legacy-tags.js", `window.QIQCOP_LEGACY_TAGS = ${JSON.stringify(historicalTags)};\nwindow.QIQCOP_FIELD_ALIASES = ${JSON.stringify(fieldAliases)};\n`);
const directoryPath = path.join(outDir, "problems/index.html");
fs.writeFileSync(directoryPath, fs.readFileSync(directoryPath, "utf8").replace("</head>", '<script src="../data/legacy-tags.js"></script></head>'));
for (const [oldSlug, newSlug] of Object.entries(fieldAliases)) {
  const page = `tag/${oldSlug}/index.html`;
  if (fs.existsSync(path.join(outDir, page))) throw new Error(`Field alias shadows a current tag: ${oldSlug}`);
  const targets = (Array.isArray(newSlug) ? newSlug : [newSlug]).map((id) => {
    const name = taxonomy.fields.find((field) => slug(field) === id);
    if (!name) throw new Error(`Unknown field alias target: ${id}`);
    return name;
  });
  if (targets.length === 1) {
    write(page, redirect(`../${slug(targets[0])}/`, targets[0]));
  } else {
    const tagged = records.filter((record) => record.fields.some((field) => targets.includes(field)));
    write(page, renderTagPage({ config, root: "../../", kind: "field", tag: oldSlug.replaceAll("-", " "),
      tagSlug: oldSlug, records: tagged, related: new Map(), successors: targets }));
  }
}
for (const [key, entry] of Object.entries(historicalTags)) {
  if (fs.existsSync(path.join(outDir, `tag/${key}/index.html`))) continue;
  const tagged = records.filter((record) => entry.ids.includes(record.id));
  write(`tag/${key}/index.html`, renderTagPage({ config, root: "../../", kind: entry.kind, tag: entry.name, tagSlug: key, historical: true, records: tagged, related: new Map() }));
}

// JSON API
const siteUrl = config.siteUrl.replace(/\/$/, "");
const apiIndex = {
  name: config.fullName,
  shortName: config.shortName,
  siteUrl: config.siteUrl,
  repositoryUrl: config.repositoryUrl,
  generated: today,
  updated: dates.updated,
  counts: { unit: "records", distinctQuestions: stats.distinctQuestions, total: stats.total, unsolved: stats.unsolved, solved: stats.solved, fields: fieldCounts.size, topics: topicCounts.size, references: stats.references, equations: stats.equations },
  problems: records.map((record) => ({
    id: record.id,
    ulid: record.ulid,
    aliases: record.aliases,
    metadata: record.metadata,
    title: record.title.text,
    status: record.status,
    fields: record.fields,
    topics: record.topics,
    tags: record.tags,
    statement: record.statement.text,
    url: `${siteUrl}/problem/${record.id}/`,
    json: `${siteUrl}/api/problems/${record.id}.json`,
    tex: `${siteUrl}/problem/${record.id}/${record.id}.tex`,
    created: record.dates.created,
    updated: record.dates.updated,
    createdAt: record.dates.createdAt,
    updatedAt: record.dates.updatedAt,
    sha256: record.sha256
  }))
};
write("api/index.json", `${JSON.stringify(apiIndex, null, 2)}\n`);
write("api/identifiers.json", `${JSON.stringify({
  schema: "qiqcop-zoo/identifiers/1",
  problems: records.map((record) => ({ id: record.id, ulid: record.ulid, aliases: record.aliases })),
  aliases: Object.fromEntries([
    ...records.flatMap((record) => record.aliases.map((alias) => [alias, { id: record.id, ulid: record.ulid }])),
    ...merges.flatMap(({ record, target }) => record.aliases.map((alias) => [alias, { id: target.id, ulid: target.ulid, mergedFrom: record.ulid }]))
  ])
}, null, 2)}\n`);
write("api/main/actors.json", `${JSON.stringify(actorRegistry.actors, null, 2)}\n`);
const describeTags = (kind, names, counts) => names.map((name) => ({
  name, kind, slug: slug(name), count: counts.get(name) ?? 0, url: counts.has(name) ? `${siteUrl}/tag/${slug(name)}/` : null
}));
write("api/tags.json", `${JSON.stringify({
  generated: today,
  fields: describeTags("field", taxonomy.fields, fieldCounts),
  topics: describeTags("topic", taxonomy.topics, topicCounts)
}, null, 2)}\n`);
const payloads = new Map();
for (const record of records) {
  const payload = {
    schema: "qiqcop-zoo/problem/3",
    id: record.id,
    ulid: record.ulid,
    aliases: record.aliases,
    metadata: record.metadata,
    url: `${siteUrl}/problem/${record.id}/`,
    title: { tex: record.title.tex, html: record.title.html, text: record.title.text },
    status: record.status,
    fields: record.fields,
    topics: record.topics,
    tags: record.tags,
    created: record.dates.created,
    updated: record.dates.updated,
    createdAt: record.dates.createdAt,
    updatedAt: record.dates.updatedAt,
    statement: record.statement,
    source: record.source,
    progress: record.progress,
    comment: record.comment,
    references: record.references,
    ...(record.contributors === undefined ? {} : { contributors: record.contributors.filter((person) => person.anonymous === false) }),
    equations: record.equations,
    equivalentRecords: record.equivalentRecords,
    related: relatedById.get(record.id).map((item) => ({ id: item.record.id, title: item.record.title.text, sharedFields: item.sharedFields, sharedTopics: item.sharedTopics })),
    sha256: record.sha256,
    sourceTex: record.sourceTex
  };
  const jsonPayload = `${JSON.stringify(payload, null, 2)}\n`;
  payloads.set(record.id, payload);
  for (const alias of record.aliases) write(`api/problems/${alias}.json`, jsonPayload);
  // An explicit adapter envelope: the main Problem object conforms to its
  // metadata schema; our status and authored record remain authoritative.
  // This is a source snapshot, not fabricated admission/review decisions.
  write(`api/main/problems/${record.ulid}.json`, `${JSON.stringify({
    schema: "qiqcop-zoo/main-adapter/1",
    problem: metadataToMainProblem(record.storedRecord),
    status: record.status,
    record: record.storedRecord
  }, null, 2)}\n`);
}

for (const { record, target, reason } of merges) {
  const payload = payloads.get(target.id);
  for (const alias of record.aliases) write(`api/problems/${alias}.json`, `${JSON.stringify({ ...payload, mergedFrom: { id: record.id, ulid: record.ulid, reason } }, null, 2)}\n`);
  write(`api/main/problems/${record.ulid}.json`, `${JSON.stringify({ schema: "qiqcop-zoo/main-adapter/1", problem: metadataToMainProblem(target), status: target.status, record: target, mergedFrom: { id: record.id, ulid: record.ulid, reason } }, null, 2)}\n`);
}
buildCompatibility({ write, records, payloads, apiIndex, legacy, config, merges });

// Sitemap, robots, llms.txt
const urls = [
  "", "problems/", "tags/", "about/", "contribute/", "contribute/progress/",
  ...records.map((record) => `problem/${record.id}/`),
  ...[...fieldCounts.keys(), ...topicCounts.keys()].map((tag) => `tag/${slug(tag)}/`)
];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${siteUrl}/${url}</loc><lastmod>${dates.updated}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /random/\nSitemap: ${siteUrl}/sitemap.xml\n`);
write("llms.txt", `# ${config.fullName} (${config.shortName})

> ${config.tagline}

The zoo holds ${stats.total} permanent records (${stats.unsolved} unsolved, ${stats.solved} solved), covering ${stats.distinctQuestions.total} distinct mathematical questions (${stats.distinctQuestions.unsolved} unsolved, ${stats.distinctQuestions.solved} solved). Explicitly equivalent formulations count once in the question totals. Search results and downloads count records. Each record has a self-contained statement with TeX mathematics, a source attribution, scoped progress items, a comment on the remaining gap, full references with alpha-style labels, one or two fields (broad research areas), and one to five topics (specific objects and techniques).

## MCP access

Connect a remote MCP client to ${config.mcp.url} using Streamable HTTP. Public catalog reads require no API key or local installation. Use get_taxonomy for area/topic labels and slugs; search_problems accepts either, case-insensitively. Search returns total matches, catalogVersion and nextCursor; count is only the current page (50 by default). Search defaults to summary rows; request view=research for complete research details directly in each result, without first collecting IDs. Research pages obey whole-problem maxBytes (default 32768); responseBytes measures compact API JSON, excluding MCP framing and client token limits. If a single problem exceeds the budget, the error reports minimumRequiredBytes and problemId; read_problem can retrieve the needed content category with automatic continuation when necessary. Continue with the same filters, view and cursor=nextCursor; if the catalog changes or you switch views, restart the query. Legacy nextOffset remains available. Use sample_problem to draw uniformly from all matching unsolved records. get_problem with view=research provides complete source, progress, comment and references with revision provenance; catalog edit dates are not research-result dates. get_status separates permanent record counts from distinct-question counts. Use read_problem to read a content category: statement (definition and retained background), history (origin and prior research), references (bibliography and service references), or comment (commentary, discussions and decisions). The initial default is statement. Every category includes the authoritative problem status and statusSource; service clause evidence status may remain open for a Solved catalog problem. Normal results return complete structured content; only oversized categories return serialized JSON text with nextCursor. Follow the cursor in order to finish the selected category; concatenate text before parsing JSON. maxBytes defaults to 8192 (range 2048–65536). There is no paragraph or block selector. documentVersion identifies the complete research view including associated records; document_changed requires restarting. Reading one category does not cover the whole problem. Whole-problem get_problem and batch search remain available. Use list_references, search_sources, and build_context for further details. build_context uses an approximate section-text budget, excluding metadata and transport framing; check formalContextComplete, incomplete, and minimumRequiredTokens before reasoning from the bundle. Setup guide: ${siteUrl}/about/#mcp.

## Machine-readable downloads

- ${siteUrl}/api/index.json: every problem with title, status, fields, topics, plain-text statement, and links.
- ${siteUrl}/api/problems/<id>.json: one full record (TeX source, HTML, plain text, references, equation labels).
- ${siteUrl}/api/identifiers.json: permanent op IDs, ULIDs, and aliases; every alias resolves through the problem API.
- ${siteUrl}/api/main/problems/<ulid>.json: main-compatible Problem metadata with our binary status and complete authored record.
- ${siteUrl}/api/tags.json: the taxonomy of fields and topics with counts.
- ${siteUrl}/api/v1/problems.jsonl.gz: compressed full static catalog snapshot. The legacy .jsonl URL remains a download; use .json for application/json.
- ${config.mcp.serviceUrl}/api/v1/problems.jsonl: current service problem views as application/x-ndjson, with HTTP gzip when accepted.
- ${siteUrl}/problem/<id>/<id>.tex: the TeX form of one record.

## Contributing

Software uses Apache-2.0. New original catalog contributions use CC BY 4.0. Earlier catalog text requires permission confirmation; do not assume the whole catalog is CC BY 4.0. Cited papers and third-party material retain their own terms. Licensing scope and attribution: ${siteUrl}/about/#licensing and ${siteUrl}/licenses/scope.txt.

Records are JSON files in ${config.repositoryUrl}/tree/${config.branch}/${config.databasePath}, with a TeX form of each in ${config.texPath}. Follow database/_template.json and open a pull request; the build validates every record. ${submissionsOnline(config) ? `Send proposals without an account at ${siteUrl}/contribute/.` : `Direct online sending is not enabled. Prepare and copy a proposal at ${siteUrl}/contribute/, then submit a GitHub issue (a GitHub account is required).`} Proposals are reviewed by the maintainers before publication.

Every new research-progress submission requires an archival manuscript or paper link reporting that result: arXiv, a Zenodo or Hexagon manuscript, another supported preprint repository, a journal article, or a paper DOI. Prepare reports at ${siteUrl}/contribute/progress/; the page explains the available sending route. Source-only GitHub posts, personal pages, shared files, and attachments do not satisfy this requirement. Existing GitHub research reports are preserved as concise direct links in each affected problem's Progress panel without retroactive archival-paper requirements. Internal maintainer review, catalog-editing discussions, and engineering work remain on GitHub and are not research-progress entries. Maintainers document reports and do not referee manuscripts or certify correctness. Solved/Unsolved remains the maintainer team's designation; a report or DOI does not change it automatically. Policy: ${config.repositoryUrl}/blob/${config.branch}/docs/RESEARCH_PROGRESS_POLICY.md.
`);

console.log(`Built ${records.length} problems, ${fieldCounts.size} fields, ${topicCounts.size} topics into ${path.relative(repoRoot, outDir) || "."}`);
console.log(`Records: ${stats.unsolved} unsolved, ${stats.solved} solved; ${stats.references} references; ${stats.equations} equations.`);
const untracked = records.filter((record) => !record.dates.tracked).length;
if (untracked) console.log(`Note: ${untracked} record(s) have no git history yet; today's date is used for them.`);

console.log(`Distinct questions: ${stats.distinctQuestions.total} total, ${stats.distinctQuestions.unsolved} unsolved, ${stats.distinctQuestions.solved} solved.`);
