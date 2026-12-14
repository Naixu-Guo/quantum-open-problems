---
id: "01M91W5DQWKEBBEV0A9BH5PAM3"
type: "Problem"
schemaVersion: "1.0"
revision: 2
createdBy: "01M1VDQX7KEACQQ8KY2HZ5DTFK"
createdAt: "2026-12-10T20:21:01.781Z"
role: "primary"
parentProblemId: null
parentClauseId: null
origin: "derived"
posed: null
areaIds: ["quantum-information-theory","quantum-resource-theory"]
topicIds: ["bound-entanglement","entanglement-measures","quantum-separability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Maximum Schmidt number of a PPT state"
aliases: ["op-2fdc3ca9a31fbc50","op_2fdc3ca9a31fbc50","01M91W5DQWKEBBEV0A9BH5PAM3"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_2fdc3ca9a31fbc50.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_2fdc3ca9a31fbc50","ulid":"01M91W5DQWKEBBEV0A9BH5PAM3","aliases":["op_2fdc3ca9a31fbc50","01M91W5DQWKEBBEV0A9BH5PAM3","op-2fdc3ca9a31fbc50"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-05T01:12:44.028Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-information-theory","quantum-resource-theory"],"topicIds":["bound-entanglement","entanglement-measures","quantum-separability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Maximum Schmidt number of a PPT state","status":"Unsolved","fields":["Quantum Information Theory","Quantum Resource Theory"],"topics":["Bound entanglement","Entanglement measures","Quantum separability"],"statement":"Let $\\rho_{AB}$ be a state on $\\mathbb C^d\\otimes\\mathbb C^d$. Its Schmidt number $\\operatorname{SN}(\\rho_{AB})$ is the least $k$ for which it is a mixture of pure states of Schmidt rank at most $k$. Write $T_B$ for partial transposition on Bob’s subsystem. The largest Schmidt number of a state with positive partial transpose is\n\\begin{equation}\nM_{\\mathrm{PPT}}(d):=\\max\\bigl\\{\\operatorname{SN}(\\rho_{AB}):\\rho_{AB}^{T_B}\\succeq0\\bigr\\}.\n\\label{eq:q17-maximum}\n\\end{equation}\nWhat is the exact value of $M_{\\mathrm{PPT}}(d)$ for each local dimension $d\\geq4$?","source":"Johnston and Lovitz study the largest Schmidt number of a PPT state at fixed local dimensions. The question asks for its exact value when the dimensions are equal \\sourcecite{ref:q17-jl26}{JL26}.","progress":["For two qutrits, the largest Schmidt number of a PPT state is two. Huber and coauthors constructed PPT states with Schmidt number growing linearly with local dimension \\sourcecite{ref:q17-hll18}{HLL18} \\sourcecite{ref:q17-jl26}{JL26}.","Johnston and Lovitz proved $M_{\\mathrm{PPT}}(d)\\geq d-\\lfloor\\sqrt{2d-1}\\rfloor$. In particular, $M_{\\mathrm{PPT}}(d)/d$ converges to one \\sourcecite{ref:q17-jl26}{JL26}."],"references":[{"key":"JL26","label":"ref:q17-jl26","tex":"Nathaniel Johnston and Benjamin Lovitz, \\emph{PPT states of almost maximal Schmidt number}. Preprint (2026). \\href{https://arxiv.org/abs/2609.11849}{arXiv:2609.11849}."},{"key":"HLL18","label":"ref:q17-hll18","tex":"Marcus Huber, Ludovico Lami, Cécilia Lancien, and Alexander Müller-Hermes, \\emph{High-Dimensional Entanglement in States with Positive Partial Transposition}. Phys. Rev. Lett. 121, 200503 (2018). \\href{https://arxiv.org/abs/1802.04975}{arXiv:1802.04975}. \\href{https://doi.org/10.1103/PhysRevLett.121.200503}{doi:10.1103/PhysRevLett.121.200503}."}],"comment":"The asymptotically unit ratio still allows different integer maxima at a given dimension. A sharp upper bound or a construction attaining $d$ would decide the value there.","contributors":[]}}
---
## Source

Johnston and Lovitz study the largest Schmidt number of a PPT state at fixed local dimensions. The question asks for its exact value when the dimensions are equal [JL26](https://arxiv.org/abs/2609.11849).

## Progress

For two qutrits, the largest Schmidt number of a PPT state is two. Huber and coauthors constructed PPT states with Schmidt number growing linearly with local dimension [HLL18](https://doi.org/10.1103/PhysRevLett.121.200503) [JL26](https://arxiv.org/abs/2609.11849).

Johnston and Lovitz proved $M_{\mathrm{PPT}}(d)\geq d-\lfloor\sqrt{2d-1}\rfloor$. In particular, $M_{\mathrm{PPT}}(d)/d$ converges to one [JL26](https://arxiv.org/abs/2609.11849).

## Comment

The asymptotically unit ratio still allows different integer maxima at a given dimension. A sharp upper bound or a construction attaining $d$ would decide the value there.

## References

**JL26** Nathaniel Johnston and Benjamin Lovitz, *PPT states of almost maximal Schmidt number*. Preprint (2026). [arXiv:2609.11849](https://arxiv.org/abs/2609.11849).

**HLL18** Marcus Huber, Ludovico Lami, Cécilia Lancien, and Alexander Müller-Hermes, *High-Dimensional Entanglement in States with Positive Partial Transposition*. Phys. Rev. Lett. 121, 200503 (2018). [arXiv:1802.04975](https://arxiv.org/abs/1802.04975). [doi:10.1103/PhysRevLett.121.200503](https://doi.org/10.1103/PhysRevLett.121.200503).
