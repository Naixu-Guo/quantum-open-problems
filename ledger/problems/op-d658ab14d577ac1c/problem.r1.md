---
id: "01MA4T93R8C2CP18DX1YHX0HAQ"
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
areaIds: ["quantum-algorithms"]
topicIds: ["quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Polynomial-time Clifford synthesis with three global controlled-Z layers"
aliases: ["op-d658ab14d577ac1c","op_d658ab14d577ac1c","01MA4T93R8C2CP18DX1YHX0HAQ"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_d658ab14d577ac1c.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_d658ab14d577ac1c","ulid":"01MA4T93R8C2CP18DX1YHX0HAQ","aliases":["op_d658ab14d577ac1c","01MA4T93R8C2CP18DX1YHX0HAQ","op-d658ab14d577ac1c"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.840Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Polynomial-time Clifford synthesis with three global controlled-Z layers","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Quantum circuit complexity"],"statement":"Is there a deterministic classical algorithm running in worst-case time polynomial in $n$\nthat returns a realization of a given $n$-qubit Clifford unitary with at most three global\ncontrolled-Z layers whenever one exists, and otherwise reports impossibility?\n\nA Clifford unitary maps Pauli operators to Pauli operators by conjugation. The input\nspecifies its action on the $2n$ single-qubit Pauli generators $X_i,Z_i$ as signed Pauli\nstrings. Equality of unitaries is taken up to global phase. A global layer is the product\nof the controlled-Z gates on the edges of any simple graph on the $n$ qubits. Each\ncontrolled-Z has matrix $\\operatorname{diag}(1,1,1,-1)$ in the computational basis. All\nthese gates commute, and edges within a layer may share vertices.\n\nAn implementation may use arbitrary tensor products of one-qubit Clifford gates before the\nfirst global layer, between global layers, and after the last one. Ancillas are forbidden.\nThe algorithm must output the graphs and the local gates on every feasible input and must\nbe correct on every input.","source":"Nemirovsky et al. \\sourcecite{ref:77ac1c-source1}{NPK+26}, equation (1), Sections III and\nVI and Appendix C.7, leave polynomial-time solvability with unrestricted outer layers\nopen. The formulation here specifies a deterministic algorithm and signed Pauli input.","progress":["Nemirovsky and coauthors give a polynomial-time procedure for the reduced three-gate\ndecomposition with the outer local layers fixed in their normal form. Their complete\nsearches over the boundary choices have exponential worst-case upper bounds\n\\sourcecite{ref:77ac1c-source1}{NPK+26}."],"references":[{"key":"NPK+26","label":"ref:77ac1c-source1","tex":"J. Nemirovsky, L. Peleg, A. B. Kish, and Y. Shapira,\n  “Efficient optimal Clifford synthesis with global interactions,” (2026).\n  \\href{https://arxiv.org/abs/2612.06108v1}{arXiv:2612.06108v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.06108}{doi:10.48550/arXiv.2612.06108}."}],"comment":"A product of local Hadamards changes the interaction basis, and local phase gates absorb\nthe diagonal terms in the paper’s symmetric binary matrices. The graph formulation counts\nthe same global interactions. Empirical runtimes on sampled inputs leave the worst-case\nquestion open.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

Nemirovsky et al. [NPK+26](https://doi.org/10.48550/arXiv.2612.06108), equation (1), Sections III and VI and Appendix C.7, leave polynomial-time solvability with unrestricted outer layers open. The formulation here specifies a deterministic algorithm and signed Pauli input.

## Progress

Nemirovsky and coauthors give a polynomial-time procedure for the reduced three-gate decomposition with the outer local layers fixed in their normal form. Their complete searches over the boundary choices have exponential worst-case upper bounds [NPK+26](https://doi.org/10.48550/arXiv.2612.06108).

## Comment

A product of local Hadamards changes the interaction basis, and local phase gates absorb the diagonal terms in the paper’s symmetric binary matrices. The graph formulation counts the same global interactions. Empirical runtimes on sampled inputs leave the worst-case question open.

## References

**NPK+26** J. Nemirovsky, L. Peleg, A. B. Kish, and Y. Shapira, “Efficient optimal Clifford synthesis with global interactions,” (2026). [arXiv:2612.06108v1](https://arxiv.org/abs/2612.06108v1). [doi:10.48550/arXiv.2612.06108](https://doi.org/10.48550/arXiv.2612.06108).
