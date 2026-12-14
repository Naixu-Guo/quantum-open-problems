---
id: "01M91W5DT8WKM7P2XWVQGV5WBE"
type: "Problem"
schemaVersion: "1.0"
revision: 3
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:49:54.764Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-resource-theory"]
topicIds: ["quantum-magic","computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: ["01M91W5DV2PBYSN4DHH5ZWHS6N","01M208CJ9MKVF4X0B83M9V7QZM"]
title: "A stabilizer span for the symmetric qubit subspace"
aliases: ["op-84f38f4f069ab69b","op_84f38f4f069ab69b","01M91W5DT8WKM7P2XWVQGV5WBE"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_84f38f4f069ab69b.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_84f38f4f069ab69b","ulid":"01M91W5DT8WKM7P2XWVQGV5WBE","aliases":["op_84f38f4f069ab69b","01M91W5DT8WKM7P2XWVQGV5WBE","op-84f38f4f069ab69b"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.104Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic","computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":["01M91W5DV2PBYSN4DHH5ZWHS6N","01M208CJ9MKVF4X0B83M9V7QZM"]},"title":"A stabilizer span for the symmetric qubit subspace","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic","Computational complexity and computability"],"statement":"Let $\\mathrm{Stab}_n$ be the set of pure $n$-qubit stabilizer vectors up to global phase. The symmetric subspace $\\operatorname{Sym}^n(\\mathbb C^2)$ is spanned by $\\ket{\\psi}^{\\otimes n}$ as $\\ket{\\psi}$ ranges over all single-qubit pure states. The minimum size of a common set of stabilizer vectors spanning this subspace is\n\\begin{equation}\nr_n:=\\min\\bigl\\{\\lvert S\\rvert:S\\subseteq\\mathrm{Stab}_n,\\ \n\\operatorname{Sym}^n(\\mathbb C^2)\\subseteq\\operatorname{span}_{\\mathbb C}S\\bigr\\}.\n\\label{eq:q23-span}\n\\end{equation}\nTensoring spanning sets gives $r_{m+n}\\leq r_m r_n$, so the exponential growth rate of $r_n$ is\n\\begin{equation}\n\\gamma_{\\mathrm{sym}}:=\\lim_{n\\to\\infty}\\frac{\\log_2 r_n}{n}\n=\\inf_{n\\geq1}\\frac{\\log_2 r_n}{n}.\n\\label{eq:q23-exponent}\n\\end{equation}\nWhat is the exact value of $\\gamma_{\\mathrm{sym}}$?","source":"Lovitz and Steffan studied generic stabilizer rank and asked for stronger bounds. Their common-span characterization gives the sequence whose exponential growth rate is requested here \\sourcecite{ref:q23-ls22}{LS22}.","progress":["For each fixed $n$, the largest exact stabilizer rank among single-qubit tensor powers coincides with $r_n$. All but finitely many single-qubit rays attain it. Lovitz and Steffan obtained $r_n=O(2^{n/2})$ \\sourcecite{ref:q23-ls22}{LS22}.","Liu and Zhou use a spectral-point theorem to derive a lower bound of $2^{n/384}$ on the exact stabilizer rank of $n$ copies of the $T$ state. With additional results on semidirect sums and rectangular matrix multiplication, their Proposition A.1 gives a lower bound of $2^{0.0656n}$ for products of pure non-stabilizer qubit states. Applying it to identical factors gives $\\gamma_{\\mathrm{sym}}\\geq 0.0656$ under the same hypotheses \\sourcecite{ref:q23-lz26}{LZ26}."],"references":[{"key":"LS22","label":"ref:q23-ls22","tex":"Benjamin Lovitz and Vincent Steffan, \\emph{New techniques for bounding stabilizer rank}. Quantum 6, 692 (2022). \\href{https://arxiv.org/abs/2110.07781}{arXiv:2110.07781}. \\href{https://doi.org/10.22331/q-2022-04-20-692}{doi:10.22331/q-2022-04-20-692}."},{"key":"LZ26","label":"ref:q23-lz26","tex":"Yinchen Liu and Huanyi Zhou, \\emph{Exponential lower bounds on exact stabilizer rank of magic states}. Preprint (2026). \\href{https://arxiv.org/abs/2612.02236v1}{arXiv:2612.02236v1}."}],"comment":"The rate must describe a common family of stabilizer vectors spanning the whole symmetric subspace. A bound for a specified qubit state, such as the $T$ state, yields a lower bound on its size.","contributors":[]}}
---
## Source

Lovitz and Steffan studied generic stabilizer rank and asked for stronger bounds. Their common-span characterization gives the sequence whose exponential growth rate is requested here [LS22](https://doi.org/10.22331/q-2022-04-20-692).

## Progress

For each fixed $n$, the largest exact stabilizer rank among single-qubit tensor powers coincides with $r_n$. All but finitely many single-qubit rays attain it. Lovitz and Steffan obtained $r_n=O(2^{n/2})$ [LS22](https://doi.org/10.22331/q-2022-04-20-692).

Liu and Zhou use a spectral-point theorem to derive a lower bound of $2^{n/384}$ on the exact stabilizer rank of $n$ copies of the $T$ state. With additional results on semidirect sums and rectangular matrix multiplication, their Proposition A.1 gives a lower bound of $2^{0.0656n}$ for products of pure non-stabilizer qubit states. Applying it to identical factors gives $\gamma_{\mathrm{sym}}\geq 0.0656$ under the same hypotheses [LZ26](https://arxiv.org/abs/2612.02236v1).

## Comment

The rate must describe a common family of stabilizer vectors spanning the whole symmetric subspace. A bound for a specified qubit state, such as the $T$ state, yields a lower bound on its size.

## References

**LS22** Benjamin Lovitz and Vincent Steffan, *New techniques for bounding stabilizer rank*. Quantum 6, 692 (2022). [arXiv:2110.07781](https://arxiv.org/abs/2110.07781). [doi:10.22331/q-2022-04-20-692](https://doi.org/10.22331/q-2022-04-20-692).

**LZ26** Yinchen Liu and Huanyi Zhou, *Exponential lower bounds on exact stabilizer rank of magic states*. Preprint (2026). [arXiv:2612.02236v1](https://arxiv.org/abs/2612.02236v1).
