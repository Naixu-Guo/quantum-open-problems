---
id: "01MA4T96K2PA7AMH5ZPCB0ET88"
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
topicIds: ["hamiltonian-learning"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Efficient learning of a gapped two-dimensional parent Hamiltonian from ground-state copies"
aliases: ["op-80aad7bea39ed25e","op_80aad7bea39ed25e","01MA4T96K2PA7AMH5ZPCB0ET88"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_80aad7bea39ed25e.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_80aad7bea39ed25e","ulid":"01MA4T96K2PA7AMH5ZPCB0ET88","aliases":["op_80aad7bea39ed25e","01MA4T96K2PA7AMH5ZPCB0ET88","op-80aad7bea39ed25e"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.746Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"derived","posed":null,"areaIds":["quantum-learning-and-tomography"],"topicIds":["hamiltonian-learning"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Efficient learning of a gapped two-dimensional parent Hamiltonian from ground-state copies","status":"Unsolved","fields":["Quantum Learning and Tomography"],"topics":["Hamiltonian learning"],"statement":"Can a quantum algorithm learn a local parent Hamiltonian with an approximately correct\nunique ground state from copies of a gapped ground state in polynomial time? Consider $n$\nqubits on a known square lattice. An unknown Hamiltonian $H$ is a sum of Hermitian terms\nof operator norm at most one with fixed bounded interaction radius and a fixed bounded\nnumber of terms touching each site. Its unique lowest-energy state $\\ket{\\psi}$ is\nseparated from the rest of the spectrum by at least a known\n$\\Delta\\geq1/\\operatorname{poly}(n)$. Given only independent copies of $\\ket{\\psi}$, the\ngeometry, these bounds and $0<\\varepsilon<1/2$, the algorithm must succeed with\nprobability at least $2/3$ in time polynomial in $n,1/\\Delta,1/\\varepsilon$.\n\nThe output is a classical description of local terms obeying the same locality and norm\nbounds. Their sum must have a unique ground state $\\ket{\\phi}$ with\n$\\frac{1}{2}\\lVert\\ket{\\psi}\\bra{\\psi}-\\ket{\\phi}\\bra{\\phi}\\rVert_1\\leq\\varepsilon$ and\nspectral gap at least $1/\\operatorname{poly}(n,1/\\Delta,1/\\varepsilon)$ for a uniform\npolynomial. Here $\\lVert\\cdot\\rVert_1$ denotes the trace norm.","source":"Tang's first question in \\sourcecite{ref:9ed25e-source1}{Tan25} asks for efficient\nlearning of a local Hamiltonian with a nearby ground state. The lattice, uniqueness,\nnormalization and quantitative gap requirements are specified here. We use the\nlowest-energy sign convention.","progress":["The unique-ground-state learning results of \\sourcecite{ref:9ed25e-source2}{YW23} concern\nsample bounds via local marginals and the cost of reconstruction."],"references":[{"key":"Tan25","label":"ref:9ed25e-source1","tex":"E. Tang, “Some open problems,” Section 1, 22 April 2025.\n  \\href{https://ewintang.com/blog/2025/04/22/open/}{Author's problem list}."},{"key":"YW23","label":"ref:9ed25e-source2","tex":"N. Yu and T. Wei,\n  “Learning marginals suffices!” (2023).\n  \\href{https://arxiv.org/abs/2303.08938v2}{arXiv:2303.08938v2}.\n  \\href{https://doi.org/10.48550/arXiv.2303.08938}{doi:10.48550/arXiv.2303.08938}."}],"comment":"The output may be any qualifying Hamiltonian. Efficient access to local marginals leaves\nthe task of producing a classical description with a guaranteed gap.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

Tang’s first question in [Tan25](https://ewintang.com/blog/2025/04/22/open/) asks for efficient learning of a local Hamiltonian with a nearby ground state. The lattice, uniqueness, normalization and quantitative gap requirements are specified here. We use the lowest-energy sign convention.

## Progress

The unique-ground-state learning results of [YW23](https://doi.org/10.48550/arXiv.2303.08938) concern sample bounds via local marginals and the cost of reconstruction.

## Comment

The output may be any qualifying Hamiltonian. Efficient access to local marginals leaves the task of producing a classical description with a guaranteed gap.

## References

**Tan25** E. Tang, “Some open problems,” Section 1, 22 April 2025. [Author’s problem list](https://ewintang.com/blog/2025/04/22/open/).

**YW23** N. Yu and T. Wei, “Learning marginals suffices!” (2023). [arXiv:2303.08938v2](https://arxiv.org/abs/2303.08938v2). [doi:10.48550/arXiv.2303.08938](https://doi.org/10.48550/arXiv.2303.08938).
