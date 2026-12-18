---
id: "01MA4T96Z6YSSFAB27T3S6Y5MY"
type: "Problem"
schemaVersion: "1.0"
revision: 1
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-18T14:59:43.253Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-learning-and-tomography"]
topicIds: ["verification-of-quantum-computation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Deterministic linear-size verification of all graph states above half spectral gap"
aliases: ["op-55d9022b5ed5f704","op_55d9022b5ed5f704","01MA4T96Z6YSSFAB27T3S6Y5MY"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_55d9022b5ed5f704.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_55d9022b5ed5f704","ulid":"01MA4T96Z6YSSFAB27T3S6Y5MY","aliases":["op_55d9022b5ed5f704","01MA4T96Z6YSSFAB27T3S6Y5MY","op-55d9022b5ed5f704"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:16.134Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["verification-of-quantum-computation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Deterministic linear-size verification of all graph states above half spectral gap","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Verification of quantum computation"],"statement":"Can a deterministic polynomial-time algorithm construct a perfectly complete local Pauli\nverification protocol of spectral gap at least $1/2+\\delta$ using at most $Cn$ settings\nfor every simple graph on $n\\geq1$ vertices, for absolute constants $C,\\delta>0$? The\ntarget $\\ket{G}$ is obtained by applying a controlled-Z gate on every edge to\n$(\\ket{+})^{\\otimes n}$ with $\\ket{+}:=(\\ket{0}+\\ket{1})/\\sqrt2$. A setting chooses one\nPauli observable $X,Y$ or $Z$ at each site before any outcomes are seen and a rule for\naccepting the joint outcome. The algorithm outputs the settings, their sampling\nprobabilities $p_j$, and the rules. Writing $P_j$ for their acceptance operators, require\n$P_j\\ket{G}=\\ket{G}$ for all settings used and $\\sum_jp_j\\langle\nv|P_j|v\\rangle\\leq1/2-\\delta$ for every unit vector $\\ket{v}$ orthogonal to $\\ket{G}$.","source":"The second construction question in the discussion of\n\\sourcecite{ref:d5f704-source1}{LWL+26} motivates this deterministic version with a fixed\nimprovement above one half.","progress":["Proposition 3 of \\sourcecite{ref:d5f704-source1}{LWL+26} gives deterministic constructions\napproaching gap $1/2$ from below. The sampling argument around equation (6) gives\nexistence of short lists at higher gaps."],"references":[{"key":"LWL+26","label":"ref:d5f704-source1","tex":"C. Li, Y. Wu, Z. Li, and H. Zhu,\n  “Optimal Verification of Graph States with Minimal Measurement Settings,” (2026).\n  \\href{https://arxiv.org/abs/2612.17315v1}{arXiv:2612.17315v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.17315}{doi:10.48550/arXiv.2612.17315}."}],"comment":"Sampling a constructed list during verification is allowed. The list itself must be\nconstructed deterministically for every graph, including exceptional graphs.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The second construction question in the discussion of [LWL+26](https://doi.org/10.48550/arXiv.2612.17315) motivates this deterministic version with a fixed improvement above one half.

## Progress

Proposition 3 of [LWL+26](https://doi.org/10.48550/arXiv.2612.17315) gives deterministic constructions approaching gap $1/2$ from below. The sampling argument around equation (6) gives existence of short lists at higher gaps.

## Comment

Sampling a constructed list during verification is allowed. The list itself must be constructed deterministically for every graph, including exceptional graphs.

## References

**LWL+26** C. Li, Y. Wu, Z. Li, and H. Zhu, “Optimal Verification of Graph States with Minimal Measurement Settings,” (2026). [arXiv:2612.17315v1](https://arxiv.org/abs/2612.17315v1). [doi:10.48550/arXiv.2612.17315](https://doi.org/10.48550/arXiv.2612.17315).
