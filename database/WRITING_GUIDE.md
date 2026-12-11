# Writing guide for QIQCOP problem items

Read this guide before writing or revising an open problem item in TeX or
HTML. The rules for prose, notation, equations, and citations apply to both
formats, including the TeX stored in the authored JSON records.

The JSON records in `database/problems_json/` are the source of truth. Keep
their TeX counterparts in `database/problems_tex/` synchronized with
`node scripts/sync-tex.mjs`. The site build produces each HTML item page at
`dist/problem/<id>/index.html`. Make content changes in the authored record
and presentation changes in the shared HTML templates and converter.

Use [_template.tex](_template.tex) for the TeX section layout and the
[contribution guide](../CONTRIBUTING.md#record-format) for record fields,
JSON escaping, TeX imports, and synchronization.

## Problem statements and notation

- Each problem statement must ask exactly one clearly defined mathematical
  question, stated once. Do not bundle independent questions or subquestions
  into the same statement, even when they concern the same state or quantity.
- Give definitions, equivalent formulations, and success criteria declaratively
  rather than repeating the question in additional interrogative sentences.
  Distinct targets, such as asymptotic growth and separate finite-copy values,
  must not be combined as requests in one statement. Flag existing bundled
  questions for review without silently dropping unresolved parts.
- Begin with the open question in one direct sentence, then give only the
  definitions and notation needed to make it precise. State domains,
  hypotheses, parameter ranges, and quantifier order explicitly.
- Make the statement self-contained. Put relations to other problems in
  the Comment section.
- Define each symbol before or at its first use. Give each symbol one meaning
  and each object one notation throughout the record. Specify conventions
  such as subsystem order, logarithm bases, and normalization when they affect
  the question.

## Mathematical symbols

- Always enclose inline mathematical expressions in dollar signs (`$...$`),
  including individual symbols such as $d$ and $\rho$.
- Always use `\mathsf{...}` in math mode for complexity classes. For example,
  `$\mathsf{PSPACE}$` renders as $\mathsf{PSPACE}$, and `$\mathsf{BQP}$`
  renders as $\mathsf{BQP}$.
- Use explicit norm delimiters, such as `$\lVert A\rVert_\infty$` for
  $\lVert A\rVert_\infty$.
- Use the forms `$\ket{\psi}$` and `$\bra{\psi}$` for quantum state vectors.
- Use literal `$:=$` for definitions in TeX and Markdown mathematics.
- For one-sided limits of real variables, use $x \to a^+$ or $x \to a^-$.
  When an existing arrow encodes monotone convergence, retain the monotonicity
  explicitly in the hypotheses or prose.
- Use standard TeX commands and write named operators with `\operatorname`,
  as in `\operatorname{tr}` and `\operatorname{supp}`.
- Both `\operatorname{tr}` and `\operatorname{Tr}` are allowed for traces
  and partial traces, as in $\operatorname{tr}(\rho)$ and
  $\operatorname{Tr}_B(\rho_{AB})$.
- Use $\succ$, $\succeq$, $\prec$, and $\preceq$ for the Löwner order
  on Hermitian matrices of the same size. The relation $A\succeq B$ means
  that $A-B$ is positive semidefinite, and $A\succ B$ means that $A-B$ is
  positive definite. Define the reversed orders correspondingly. Use ordinary
  inequality symbols for scalar and entrywise comparisons.
- Write differentials with an upright $\mathrm{d}$, as in $\mathrm{d}x$,
  rather than an italic $d$.
- When $\log$ has no subscript, its base is $e$ by default. An item's
  explicitly declared logarithm base takes precedence. State the base and
  units of entropies, capacities, and rates explicitly. Use $\log_2$ for
  quantities measured in bits or ebits. Preserve declared bases, units, and
  numerical values when revising an existing item.
- Always use $\arctan$, $\arcsin$, $\arccos$, and so on for the inverse
  trigonometric functions.
- Use $\subseteq$ for inclusion and $\subsetneq$ for strict inclusion.
- Write inner products as `$\langle\phi|\psi\rangle$` and outer products as
  `$\ket{\psi}\bra{\phi}$`.
- Use $\varepsilon$ in preference to $\epsilon$.
- Prefer $\rho$ to $\varrho$ and $\ell$ to $l$ when the notation is
  unambiguous.
- Write vectors as $\mathbf{x}$ or $\boldsymbol{\alpha}$ using `\mathbf`
  or `\boldsymbol`.

## Displayed equations and labels

- Number every displayed equation with `\begin{equation}...\end{equation}`
  and assign a unique `\label{eq:...}`. Integrate the display grammatically
  into the surrounding sentence, with punctuation that follows the sentence.
  Do not end the introduction just to put the equation in a separate sentence.
- Use `\eqref` only when a cross-reference helps the reader. A displayed
  equation does not need to be cited merely because it is numbered. Refer to
  equations after they appear; use a forward reference only when essential.
  Check numbering, labels, and any references during review.
- Labels are local to a record. Use a prefix unique to the record, such as
  `eq:a1b2-trace`, and use the same prefix for reference labels.

```latex
The density operator $\rho$ satisfies
\begin{equation}
  \operatorname{Tr}(\rho)=1.
  \label{eq:a1b2-trace}
\end{equation}
```

## Progress and references

- Document actual research-progress reports with their relevant sources.
  Use compact direct hyperlinks for historical GitHub reports, including
  partial, disputed, closed, or withdrawn reports. Add only a brief qualifier
  when needed. Preserve provenance in the linked thread and inventory without
  repeating dates, author details, or review discussion in the panel. Follow
  the [research progress policy](../docs/RESEARCH_PROGRESS_POLICY.md) for
  eligible sources and the distinction between documenting a report and
  verifying its mathematics. Internal editorial and engineering work belongs
  in the relevant review or development discussion.
- Use alpha-style keys such as `[BDSW96]` and cite every reference at least
  once with `\sourcecite`. Every citation must point to an entry in the same
  record. Use reference labels with the record's prefix, such as
  `ref:a1b2-source`.
- Give complete bibliographic information and DOI, arXiv, or Zenodo links
  when available, following the examples in [_template.tex](_template.tex).
- State the precise remaining gap in the Comment section and explain any
  relationship to other catalog problems there.

## Writing guidelines

- Keep the writing friendly and assume a general audience interested in
  quantum information and quantum computation.
- Avoid colons, semicolons, hyphens, and em dashes unless they are absolutely
  necessary or required for technical reasons.

## Supported TeX and HTML rendering

Text mode supports the constructs used by the collection, including `\emph`,
`\textbf`, `\texttt`, `\textup`, `\href`, `\url`, quotes and dashes, accents
(`\'e`, `\"u`, `\v{s}`, `\.{Z}`, ...), `\ss`, `\l`, `\L`, `\DJ`, `\newline`,
`itemize` and `enumerate`, `\sourcecite`, and `\eqref`. Mathematics passes
through to MathJax with record-local equation references resolved. External
`\href` and `\url` targets must be absolute `http://` or `https://` URLs.
The build checks these targets in prose, references, and mathematics.

An unsupported text-mode command stops the build with the offending fragment.
Extend [the TeX converter](../site/lib/tex.mjs) if a new construct is needed.
The build rejects TeX macro definitions and aliases in authored records.
Provide any shared notation commands through the host document's preamble or
the page's MathJax configuration.
For example, a standalone LaTeX document can load `\usepackage{braket}`
in its preamble to use `\bra` and `\ket`.

## HTML problem pages

The [page templates](../site/lib/render.mjs) render each item from its
validated record. The [TeX converter](../site/lib/tex.mjs) prepares the prose,
mathematics, equation references, and citations for those templates.

- Preserve the statement, hypotheses, parameter ranges, notation, source
  attribution, and scope of each progress report across the TeX and HTML
  versions.
- Use a descriptive page title and semantic headings, paragraphs, and lists.
  Keep the Problem, Source, Progress, Comment, and References sections easy to
  find. Show the record's status and classification with their existing labels.
- Keep equation anchors, citation keys, and bibliography links connected to
  the corresponding record. Use descriptive link text and retain direct links
  to historical research-progress reports.
- Escape text when inserting it into HTML. Preserve mathematical expressions
  while escaping characters such as `<` and `&`. Use the existing conversion
  and rendering helpers for record content.

### Mathematics in HTML

Use MathJax to render LaTeX mathematics in HTML. Keep dollar signs around
inline mathematics in authored content. The site's converter translates
those delimiters to the delimiters configured by the shared page template.
It also gives displayed equations explicit `\tag{...}` values and resolves
record-local `\eqref` targets. Preserve these generated tags and references
when updating the HTML presentation.

For a separately authored HTML item page, include a MathJax configuration and
loader script. Enable dollar-delimited inline mathematics with
`inlineMath: [["$", "$"]]`. Use numbered, labeled equation environments and
configure `tags: "ams"` when MathJax assigns the equation numbers. Make the
notation commands used by the item, including `\ket` and `\bra`, available
through its MathJax setup. Use literal `$:=$` so definitions render without
an extra macro. Check inline formulas, displayed equations, and equation
references in the browser for parser errors and undefined commands, which
can appear in red.

## Checking edits

The build checks record structure, JSON/TeX agreement, citation targets, and
labels in numbered equation environments. Manual review also covers the
notation rules in this guide, sentence flow around displays, useful equation
references, and browser mathematics rendering.

Follow the [record synchronization](../CONTRIBUTING.md#record-format) and
[ledger export](../CONTRIBUTING.md#metadata-and-main-exports) workflows after
content changes. Run `node site/build.mjs` and inspect the generated problem
page. Check symbol consistency, equation numbers and references, citation
targets, and the agreement between the JSON record, its TeX form, and the
rendered HTML. For HTML presentation changes, inspect both inline and display
mathematics and verify that headings, lists, and links remain readable.
