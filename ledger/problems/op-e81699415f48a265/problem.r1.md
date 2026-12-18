---
id: "01MA4T965YS84QS75KBTT74612"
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
areaIds: ["quantum-information-theory"]
topicIds: ["quantum-communication-complexity","channel-simulation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Optimal communication tail for exact classical simulation of a quantum message"
aliases: ["op-e81699415f48a265","op_e81699415f48a265","01MA4T965YS84QS75KBTT74612"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_e81699415f48a265.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_e81699415f48a265","ulid":"01MA4T965YS84QS75KBTT74612","aliases":["op_e81699415f48a265","01MA4T965YS84QS75KBTT74612","op-e81699415f48a265"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.326Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-communication-complexity","channel-simulation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Optimal communication tail for exact classical simulation of a quantum message","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum communication complexity","Channel simulation"],"statement":"What is the supremal tail exponent $\\beta_d^*$ for exact one-way classical simulation of a\n$d$-dimensional pure quantum message for each fixed integer $d\\geq4$? Alice knows a unit\nvector $\\ket{\\psi}\\in\\mathbb{C}^d$ and Bob a finite measurement $(E_a)_a$ with\n$E_a\\succeq0$ and $\\sum_a E_a=I_d$. They share randomness $\\lambda$ independent of both\ninputs and may use private coins. Alice sends one symbol from an alphabet of size\n$\\ell_\\lambda$ fixed by the shared randomness. Bob must output $a$ with probability\nexactly $\\langle\\psi|E_a|\\psi\\rangle$ for every input pair, after averaging over all\nrandomness. Take the supremum of $\\beta\\geq0$ for which some such protocol and finite $C$\nsatisfy $\\Pr_\\lambda[\\log_2\\ell_\\lambda>k]\\leq C2^{-\\beta k}$ for every integer $k\\geq0$.","source":"This is the concluding exponent question in \\sourcecite{ref:48a265-source1}{CSB26} under\nits Definition 1.","progress":["Theorems 1 and 2 of \\sourcecite{ref:48a265-source1}{CSB26} give\n$1/(2d-2)\\leq\\beta_d^*\\leq1$. The worst-case obstruction for exact simulation is also\nstudied in \\sourcecite{ref:48a265-source2}{DSV26}."],"references":[{"key":"CSB26","label":"ref:48a265-source1","tex":"R. Castellano, P. Sekatski, and N. Brunner,\n  “The cost of classically simulating quantum communication is as high as it could be,” (2026).\n  \\href{https://arxiv.org/abs/2610.19060v2}{arXiv:2610.19060v2}.\n  \\href{https://doi.org/10.48550/arXiv.2610.19060}{doi:10.48550/arXiv.2610.19060}."},{"key":"DSV26","label":"ref:48a265-source2","tex":"C. de Gois, T. S. R. Santos, and C. Vieira,\n  “Quantum communication and Bell nonlocality require infinite classical communication to simulate,” (2026).\n  \\href{https://arxiv.org/abs/2609.04182v1}{arXiv:2609.04182v1}.\n  \\href{https://doi.org/10.48550/arXiv.2609.04182}{doi:10.48550/arXiv.2609.04182}."}],"comment":"The random variable is the bit cost of the available alphabet. An input-dependent codeword\nlength would define a different tail.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the concluding exponent question in [CSB26](https://doi.org/10.48550/arXiv.2610.19060) under its Definition 1.

## Progress

Theorems 1 and 2 of [CSB26](https://doi.org/10.48550/arXiv.2610.19060) give $1/(2d-2)\leq\beta_d^*\leq1$. The worst-case obstruction for exact simulation is also studied in [DSV26](https://doi.org/10.48550/arXiv.2609.04182).

## Comment

The random variable is the bit cost of the available alphabet. An input-dependent codeword length would define a different tail.

## References

**CSB26** R. Castellano, P. Sekatski, and N. Brunner, “The cost of classically simulating quantum communication is as high as it could be,” (2026). [arXiv:2610.19060v2](https://arxiv.org/abs/2610.19060v2). [doi:10.48550/arXiv.2610.19060](https://doi.org/10.48550/arXiv.2610.19060).

**DSV26** C. de Gois, T. S. R. Santos, and C. Vieira, “Quantum communication and Bell nonlocality require infinite classical communication to simulate,” (2026). [arXiv:2609.04182v1](https://arxiv.org/abs/2609.04182v1). [doi:10.48550/arXiv.2609.04182](https://doi.org/10.48550/arXiv.2609.04182).
