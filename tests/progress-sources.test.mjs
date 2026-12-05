import assert from "node:assert/strict";
import test from "node:test";
import { normalizeArchivalLink, normalizeHistoricalLink } from "../shared/progress-sources.mjs";

test("canonical sources preserve manuscript versions and normalize common paper identifiers", () => {
  for (const [input, url, type] of [
    ["arXiv:2509.12345v2", "https://arxiv.org/abs/2509.12345v2", "arxiv"],
    ["https://arxiv.org/pdf/quant-ph/0605070v1.pdf", "https://arxiv.org/abs/quant-ph/0605070v1", "arxiv"],
    ["http://zenodo.org/record/123456", "https://zenodo.org/records/123456", "zenodo"],
    ["doi:10.1000/example", "https://doi.org/10.1000/example", "doi"],
    ["https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.123.123456", "https://doi.org/10.1103/PhysRevLett.123.123456", "doi"],
    ["https://eprint.iacr.org/2026/123.pdf", "https://eprint.iacr.org/2026/123", "preprint"],
    ["https://quantum-journal.org/papers/q-2026-01-01-1234/", "https://quantum-journal.org/papers/q-2026-01-01-1234/", "publication"],
  ]) assert.deepEqual(normalizeArchivalLink(input), { url, type });
});

test("new progress cannot substitute arbitrary links, home pages, credentials, or disguised hosts", () => {
  for (const value of [undefined, "", "   ", "Paper title", "https://arxiv.org", "https://arxiv.org/abs/2513.12345", "https://zenodo.org", "https://doi.org/", "https://github.com/Naixu-Guo/quantum-open-problems/issues/1", "https://example.com/paper.pdf", "https://arxiv.org.example.com/abs/2509.12345", "https://user:password@arxiv.org/abs/2509.12345", "https://arxiv.org:9000/abs/2509.12345", "javascript:alert(1)", "https://arxiv.org/abs/2509.12345\nhttps://evil.example", "https://doi.org/10.1000/%ZZ"])
    assert.throws(() => normalizeArchivalLink(value), undefined, String(value));
});

test("Hexagon manuscript records and PDFs preserve the explicitly cited version", () => {
  for (const [input, url] of [
    ["https://hexagonmath.org/2611.01104v1", "https://hexagonmath.org/2611.01104v1"],
    ["https://hexagonmath.org/abs/2611.01104v1", "https://hexagonmath.org/2611.01104v1"],
    ["http://hexagonmath.org/pdf/2611.01104v1", "https://hexagonmath.org/2611.01104v1"],
    ["https://hexagonmath.org/pdf/2611.01104v12/", "https://hexagonmath.org/2611.01104v12"],
    ["https://hexagonmath.org/2611.01104/", "https://hexagonmath.org/2611.01104"],
  ]) assert.deepEqual(normalizeArchivalLink(input), { url, type: "preprint" });
});

test("Hexagon support accepts only manuscript routes on the official host", () => {
  for (const value of [
    "https://hexagonmath.org/",
    "https://hexagonmath.org/about",
    "https://hexagonmath.org/admin",
    "https://hexagonmath.org/sign-in",
    "https://hexagonmath.org/abs/",
    "https://hexagonmath.org/api/v1/works/2611.01104v1",
    "https://hexagonmath.org/src/2611.01104v1",
    "https://hexagonmath.org/2611.01104v1/source",
    "https://hexagonmath.org/2613.01104v1",
    "https://hexagonmath.org/2611.1104v1",
    "https://hexagonmath.org/2611.01104v0",
    "https://hexagonmath.org/2611.01104v01",
    "https://hexagonmath.org/pdf/2611.01104v1.pdf",
    "https://hexagonmath.org/pdf%2f2611.01104v1",
    "https://hexagonmath.org/pdf/%32%36%31%31.01104v1",
    "https://hexagonmath.org/2611.01104v1?download=1",
    "https://hexagonmath.org/2611.01104v1?",
    "https://hexagonmath.org/pdf/2611.01104v1#page=1",
    "https://hexagonmath.org/2611.01104v1#",
    "https://hexagonmath.org.example.org/2611.01104v1",
    "https://www.hexagonmath.org/2611.01104v1",
    "https://user:password@hexagonmath.org/2611.01104v1",
    "https://hexagonmath.org:9000/2611.01104v1",
  ]) assert.throws(() => normalizeArchivalLink(value), undefined, value);
});

test("ECCC accepts report manuscripts and preserves explicit revision downloads", () => {
  for (const [input, url] of [
    ["http://eccc.weizmann.ac.il/report/2026/258", "https://eccc.weizmann.ac.il/report/2026/258/"],
    ["https://eccc.weizmann.ac.il/report/2026/258/", "https://eccc.weizmann.ac.il/report/2026/258/"],
    ["https://eccc.weizmann.ac.il/report/2026/258/download/", "https://eccc.weizmann.ac.il/report/2026/258/"],
    ["https://eccc.weizmann.ac.il/report/2026/170/revision/1/download", "https://eccc.weizmann.ac.il/report/2026/170/revision/1/download"],
    ["https://eccc.weizmann.ac.il/report/2026/170/revision/1/download/", "https://eccc.weizmann.ac.il/report/2026/170/revision/1/download"],
  ]) assert.deepEqual(normalizeArchivalLink(input), { url, type: "preprint" });
  for (const value of [
    "https://eccc.weizmann.ac.il/",
    "https://eccc.weizmann.ac.il/report/2026/",
    "https://eccc.weizmann.ac.il/author/1/",
    "https://eccc.weizmann.ac.il/report/2026/000/",
    "https://eccc.weizmann.ac.il/report/2026/258/comment/1/",
    "https://eccc.weizmann.ac.il/report/2026/170/revision/0/download",
    "https://eccc.weizmann.ac.il/report/2026/258%2fdownload",
    "https://eccc.weizmann.ac.il/report/2026/258/download?source=elsewhere",
    "https://eccc.weizmann.ac.il/report/2026/258/#comment",
    "https://eccc.weizmann.ac.il.example.org/report/2026/258/",
    "https://user:password@eccc.weizmann.ac.il/report/2026/258/",
    "https://eccc.weizmann.ac.il:9000/report/2026/258/",
  ]) assert.throws(() => normalizeArchivalLink(value), undefined, value);
});

test("OpenAI math sources require an immutable manuscript PDF in the official repository", () => {
  const commit = "0123456789abcdef0123456789abcdef01234567";
  const prefix = `https://github.com/openai/math/blob/${commit}`;
  const manuscript = `${prefix}/preprints/The-entropy-photon-number-inequality-September-24-2026/paper.pdf`;
  assert.deepEqual(normalizeArchivalLink(manuscript), { url: manuscript, type: "preprint" });
  assert.deepEqual(normalizeArchivalLink(manuscript.replace(commit, commit.toUpperCase())), { url: manuscript, type: "preprint" });
  for (const value of [
    "https://github.com/openai/math",
    "https://github.com/openai/math/issues/1",
    `${prefix}/README.md`,
    `${prefix}/preprints/paper.pdf`,
    `${prefix}/preprints/Example/README.md`,
    `${prefix}/preprints/Example/README.pdf`,
    `${prefix}/preprints/Example/paper.tex`,
    `${prefix}/preprints/Example/supplement/paper.pdf`,
    `${prefix}/preprints/Example%2fsupplement/paper.pdf`,
    `${prefix}/preprints/Example/paper%2epdf`,
    manuscript.replace(commit, "main"),
    manuscript.replace(commit, "v1.0.0"),
    manuscript.replace(commit, commit.slice(0, 7)),
    manuscript.replace(commit, `${commit}0`),
    manuscript.replace(commit, `${commit.slice(0, -1)}g`),
    manuscript.replace("openai/math", "another/math"),
    manuscript.replace("openai/math", "openai/other"),
    manuscript.replace("/blob/", "/raw/"),
    manuscript.replace("github.com", "github.com.example.org"),
    manuscript.replace("github.com", "www.github.com"),
    manuscript.replace("github.com", "raw.githubusercontent.com"),
    `${manuscript}?raw=true`,
    `${manuscript}#page=1`,
  ]) assert.throws(() => normalizeArchivalLink(value), undefined, value);
});

test("historical links identify the original project report or comment without claiming eligibility", () => {
  assert.equal(normalizeHistoricalLink("https://github.com/Naixu-Guo/quantum-open-problems/issues/12#issuecomment-1234"), "https://github.com/Naixu-Guo/quantum-open-problems/issues/12#issuecomment-1234");
  assert.equal(normalizeHistoricalLink("https://github.com/naixu-guo/quantum-open-problems/pull/42"), "https://github.com/Naixu-Guo/quantum-open-problems/pull/42");
  for (const value of ["https://github.com/Naixu-Guo/quantum-open-problems/issues", "https://github.com/elsewhere/repo/issues/12", "https://github.com/Naixu-Guo/quantum-open-problems/issues/12?claim=new", "https://github.com/Naixu-Guo/quantum-open-problems/issues/12#unknown", "https://example.com/Naixu-Guo/quantum-open-problems/issues/12"])
    assert.throws(() => normalizeHistoricalLink(value));
});

test("missing and malformed historical URLs request the original GitHub report, never a manuscript", () => {
  for (const value of [undefined, "", "   ", "issues/12", "https://github.com/Naixu-Guo/quantum-open-problems/issues/12\nother", "javascript:alert(1)", "https://user:secret@github.com/Naixu-Guo/quantum-open-problems/issues/12", "https://github.com:9000/Naixu-Guo/quantum-open-problems/issues/12"]) {
    assert.throws(() => normalizeHistoricalLink(value), error => {
      assert.match(error.message, /original GitHub issue, pull request, or report comment/u);
      assert.doesNotMatch(error.message, /archival|manuscript|paper|DOI/u);
      return true;
    });
  }
});
