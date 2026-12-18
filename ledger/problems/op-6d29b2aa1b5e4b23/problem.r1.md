---
id: "01MA4T969RHRF21EPFAA0TPWM7"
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
topicIds: ["quantum-capacity","additivity-and-regularization"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Global coherent-information optimality from geometric response dominance"
aliases: ["op-6d29b2aa1b5e4b23","op_6d29b2aa1b5e4b23","01MA4T969RHRF21EPFAA0TPWM7"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_6d29b2aa1b5e4b23.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_6d29b2aa1b5e4b23","ulid":"01MA4T969RHRF21EPFAA0TPWM7","aliases":["op_6d29b2aa1b5e4b23","01MA4T969RHRF21EPFAA0TPWM7","op-6d29b2aa1b5e4b23"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.448Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["quantum-capacity","additivity-and-regularization"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Global coherent-information optimality from geometric response dominance","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Quantum capacity","Additivity and regularization"],"statement":"Does geometric response dominance at a full-rank one-use maximizing input under the\nassumptions below imply that the unassisted quantum capacity equals the one-use coherent\ninformation? Let $\\mathcal{N}$ be a finite-dimensional completely positive\ntrace-preserving map with positive definite Choi matrix\n$(\\operatorname{id}\\otimes\\mathcal{N})(\\ket{\\Omega}\\bra\\Omega)$ for\n$\\ket{\\Omega}:=\\sum_i\\ket{i}\\otimes\\ket{i}$ in an input basis. Let $\\mathcal{E}$ be the\nother output of its isometric dilation. Put $I_n(\\rho):=S(\\mathcal{N}^{\\otimes\nn}(\\rho))-S(\\mathcal{E}^{\\otimes n}(\\rho))$, with\n$S(\\sigma):=-\\operatorname{Tr}\\sigma\\log_2\\sigma$ in bits. Take a full-rank density\noperator $\\tau$ maximizing $I_1$ and assume that $\\mathcal{N}(\\tau)$ commutes with every\n$\\mathcal{N}(X)$.\n\nFor $\\mathcal{F}\\in\\{\\mathcal{N},\\mathcal{E}\\}$ write\n$G_{\\mathcal{F}}(X):=\\mathcal{F}^\\dagger[\\mathcal{F}(\\tau)^{-1/2}\\mathcal{F}(X)\\mathcal{F}(\\tau)^{-1/2}]$,\nusing the Hilbert–Schmidt adjoint and inverses on supports. Assume\n$\\operatorname{Tr}[X^\\dagger(G_{\\mathcal{N}}-G_{\\mathcal{E}})(X)]\\geq0$ for every input\noperator $X$. The asserted equality is $\\sup_{n\\geq1}\\max_{\\rho}I_n(\\rho)/n=I_1(\\tau)$,\nwith arbitrary joint input states $\\rho$.","source":"The closing question in \\sourcecite{ref:5e4b23-source1}{Das26} uses Definition 2 and the\nhypotheses of Theorem 1.","progress":["Theorem 1 of \\sourcecite{ref:5e4b23-source1}{Das26} connects the response comparison to\nstrict local optimality of all tensor powers of the input. The separation in Theorem 2\nfails the response comparison."],"references":[{"key":"Das26","label":"ref:5e4b23-source1","tex":"S. Das,\n  “Single-letter quantum capacity and the limits of local analysis,” (2026).\n  \\href{https://arxiv.org/abs/2612.25093v1}{arXiv:2612.25093v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.25093}{doi:10.48550/arXiv.2612.25093}."}],"comment":"A counterexample needs a global gain at some blocklength while preserving the one-use\noptimum, commutation and response inequality.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The closing question in [Das26](https://doi.org/10.48550/arXiv.2612.25093) uses Definition 2 and the hypotheses of Theorem 1.

## Progress

Theorem 1 of [Das26](https://doi.org/10.48550/arXiv.2612.25093) connects the response comparison to strict local optimality of all tensor powers of the input. The separation in Theorem 2 fails the response comparison.

## Comment

A counterexample needs a global gain at some blocklength while preserving the one-use optimum, commutation and response inequality.

## References

**Das26** S. Das, “Single-letter quantum capacity and the limits of local analysis,” (2026). [arXiv:2612.25093v1](https://arxiv.org/abs/2612.25093v1). [doi:10.48550/arXiv.2612.25093](https://doi.org/10.48550/arXiv.2612.25093).
