---
id: "01MA4T95TRS5AX7NE1H3Q1F7GR"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "source-stated"
posed: null
areaIds: ["quantum-resource-theory"]
topicIds: ["quantum-magic","local-unitary-equivalence"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Ordered Schmidt coefficients and minimum stabilizer entropy on a local unitary orbit"
aliases: ["op-90ec86a3ebc9fe32","op_90ec86a3ebc9fe32","01MA4T95TRS5AX7NE1H3Q1F7GR"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_90ec86a3ebc9fe32.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_90ec86a3ebc9fe32","ulid":"01MA4T95TRS5AX7NE1H3Q1F7GR","aliases":["op_90ec86a3ebc9fe32","01MA4T95TRS5AX7NE1H3Q1F7GR","op-90ec86a3ebc9fe32"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:14.968Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-resource-theory"],"topicIds":["quantum-magic","local-unitary-equivalence"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Ordered Schmidt coefficients and minimum stabilizer entropy on a local unitary orbit","status":"Unsolved","fields":["Quantum Resource Theory"],"topics":["Quantum magic","Local unitary equivalence"],"statement":"Is the order-two stabilizer entropy on every bipartite pure qubit state's local unitary\norbit minimized by arranging its Schmidt coefficients in decreasing computational order?\nLet $A,B$ have $a,b\\geq1$ qubits, $N:=a+b$, and let $\\mu_0\\geq\\cdots\\geq\\mu_{r-1}>0$ be\nthe Schmidt amplitudes of a unit vector $\\ket{\\psi}$, so $\\sum_j\\mu_j^2=1$. Define\n$\\ket{s}:=\\sum_{j=0}^{r-1}\\mu_j\\ket{j}_A\\otimes\\ket{j}_B$ with the ordinary binary\nrepresentation padded on the left to the respective register lengths. For a unit vector\n$\\ket{v}$ put $M_2(v):=-\\log_2(2^{-N}\\sum_{P\\in\\{I,X,Y,Z\\}^{\\otimes N}}\\langle\nv|P|v\\rangle^4)$ in bits. The proposed minimum is $M_2(s)$ over all vectors $(U_A\\otimes\nU_B)\\ket{\\psi}$ with arbitrary unitary operators on the two registers.","source":"This is Conjecture 1 of \\sourcecite{ref:c9fe32-source1}{Sie26a} with the conventions of\nequations (4)–(6).","progress":["Theorems 1 and 2 of \\sourcecite{ref:c9fe32-source1}{Sie26a} establish the claim for\nSchmidt rank at most six and for particular families of spectra. The discussion in\n\\sourcecite{ref:c9fe32-source2}{Sie26b} distinguishes the optimization of other measures\nof magic."],"references":[{"key":"Sie26a","label":"ref:c9fe32-source1","tex":"P. Sierant,\n  “Spectral geometry of nonlocal stabilizer entropy,” (2026).\n  \\href{https://arxiv.org/abs/2609.13106v2}{arXiv:2609.13106v2}.\n  \\href{https://doi.org/10.48550/arXiv.2609.13106}{doi:10.48550/arXiv.2609.13106}."},{"key":"Sie26b","label":"ref:c9fe32-source2","tex":"P. Sierant,\n  “Exact quantification of nonlocal magic,” (2026).\n  \\href{https://arxiv.org/abs/2608.28563v2}{arXiv:2608.28563v2}.\n  \\href{https://doi.org/10.48550/arXiv.2608.28563}{doi:10.48550/arXiv.2608.28563}."}],"comment":"The global optimization includes arbitrary changes of Schmidt bases. A permutation\nargument alone leaves continuous changes of basis to be controlled.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is Conjecture 1 of [Sie26a](https://doi.org/10.48550/arXiv.2609.13106) with the conventions of equations (4)–(6).

## Progress

Theorems 1 and 2 of [Sie26a](https://doi.org/10.48550/arXiv.2609.13106) establish the claim for Schmidt rank at most six and for particular families of spectra. The discussion in [Sie26b](https://doi.org/10.48550/arXiv.2608.28563) distinguishes the optimization of other measures of magic.

## Comment

The global optimization includes arbitrary changes of Schmidt bases. A permutation argument alone leaves continuous changes of basis to be controlled.

## References

**Sie26a** P. Sierant, “Spectral geometry of nonlocal stabilizer entropy,” (2026). [arXiv:2609.13106v2](https://arxiv.org/abs/2609.13106v2). [doi:10.48550/arXiv.2609.13106](https://doi.org/10.48550/arXiv.2609.13106).

**Sie26b** P. Sierant, “Exact quantification of nonlocal magic,” (2026). [arXiv:2608.28563v2](https://arxiv.org/abs/2608.28563v2). [doi:10.48550/arXiv.2608.28563](https://doi.org/10.48550/arXiv.2608.28563).
