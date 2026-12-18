---
id: "01MA4T96VMGY7DYP9PFCRC88D9"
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
topicIds: ["open-quantum-systems","hamiltonian-simulation"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Nearly linear simulation of lattice Lindblad dynamics without ancilla resets"
aliases: ["op-b8edb4a720baa4d3","op_b8edb4a720baa4d3","01MA4T96VMGY7DYP9PFCRC88D9"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_b8edb4a720baa4d3.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_b8edb4a720baa4d3","ulid":"01MA4T96VMGY7DYP9PFCRC88D9","aliases":["op_b8edb4a720baa4d3","01MA4T96VMGY7DYP9PFCRC88D9","op-b8edb4a720baa4d3"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:16.020Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-algorithms"],"topicIds":["open-quantum-systems","hamiltonian-simulation"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Nearly linear simulation of lattice Lindblad dynamics without ancilla resets","status":"Unsolved","fields":["Quantum Algorithms"],"topics":["Open quantum systems","Hamiltonian simulation"],"statement":"Can every bounded-strength local Lindblad evolution on a fixed-dimensional lattice be\nsimulated to diamond norm error $\\varepsilon$ with\n$O(Nt\\operatorname{polylog}(Nt/\\varepsilon))$ one- and two-qubit gates and only\n$O(N\\operatorname{polylog}(Nt/\\varepsilon))$ initialized ancillas in total, with no\nintermediate reset? Take $N$ sites of fixed local dimension, $t\\geq1$ and\n$0<\\varepsilon<1/2$. The target is $e^{t\\mathcal{L}}$ for an explicitly specified\ntime-independent sum $\\mathcal{L}=\\sum_Z\\mathcal{L}_Z$ of Lindblad generators, each\nsupported on a region $Z$ of bounded diameter, with $\\max_i\\sum_{Z\\ni\ni}\\lVert\\mathcal{L}_Z\\rVert_\\diamond=O(1)$. The diamond norm is the induced trace norm\nafter adjoining an identity map on a reference of the input dimension. Encode each site in\na constant number of qubits. All ancillas start in $\\ket{0}$ and the entire simulation is\nunitary until the final discard of environment and work registers.","source":"This is the question about avoiding fresh ancillas in the conclusion of\n\\sourcecite{ref:baa4d3-source1}{TYM26}.","progress":["Segmented simulations can discard environments after short intervals\n\\sourcecite{ref:baa4d3-source3}{Kit26}. Theorem A of\n\\sourcecite{ref:baa4d3-source2}{SWY+26} gives a peak space bound of\n$O(N\\operatorname{polylog}(Nt/\\varepsilon))$ with\n$O(Nt\\operatorname{polylog}(Nt/\\varepsilon))$ total auxiliary initializations."],"references":[{"key":"TYM26","label":"ref:baa4d3-source1","tex":"R. Trivedi, X. Yu, and D. Malz,\n  “Near-optimal quantum simulation of lattice Lindbladian dynamics,” (2026).\n  \\href{https://arxiv.org/abs/2609.36203v1}{arXiv:2609.36203v1}.\n  \\href{https://doi.org/10.48550/arXiv.2609.36203}{doi:10.48550/arXiv.2609.36203}."},{"key":"SWY+26","label":"ref:baa4d3-source2","tex":"Z. Shen, Y. Wu, X. Yuan, and Y. Zhang,\n  “Shallow Quantum Circuits for Geometrically Local Lindblad Dynamics,” (2026).\n  \\href{https://arxiv.org/abs/2610.05362v2}{arXiv:2610.05362v2}.\n  \\href{https://doi.org/10.48550/arXiv.2610.05362}{doi:10.48550/arXiv.2610.05362}."},{"key":"Kit26","label":"ref:baa4d3-source3","tex":"J. Kitchen,\n  “Causal Query Compression for Lindblad Dynamics: Optimal Queries and Nearly Linear Local Simulation,” (2026).\n  \\href{https://arxiv.org/abs/2609.31312v2}{arXiv:2609.31312v2}.\n  \\href{https://doi.org/10.48550/arXiv.2609.31312}{doi:10.48550/arXiv.2609.31312}."}],"comment":"The two requested bounds must hold in one circuit. A small environment inferred from the\nfinal channel rank gives no corresponding bound on the cost of implementing the dilation.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the question about avoiding fresh ancillas in the conclusion of [TYM26](https://doi.org/10.48550/arXiv.2609.36203).

## Progress

Segmented simulations can discard environments after short intervals [Kit26](https://doi.org/10.48550/arXiv.2609.31312). Theorem A of [SWY+26](https://doi.org/10.48550/arXiv.2610.05362) gives a peak space bound of $O(N\operatorname{polylog}(Nt/\varepsilon))$ with $O(Nt\operatorname{polylog}(Nt/\varepsilon))$ total auxiliary initializations.

## Comment

The two requested bounds must hold in one circuit. A small environment inferred from the final channel rank gives no corresponding bound on the cost of implementing the dilation.

## References

**TYM26** R. Trivedi, X. Yu, and D. Malz, “Near-optimal quantum simulation of lattice Lindbladian dynamics,” (2026). [arXiv:2609.36203v1](https://arxiv.org/abs/2609.36203v1). [doi:10.48550/arXiv.2609.36203](https://doi.org/10.48550/arXiv.2609.36203).

**SWY+26** Z. Shen, Y. Wu, X. Yuan, and Y. Zhang, “Shallow Quantum Circuits for Geometrically Local Lindblad Dynamics,” (2026). [arXiv:2610.05362v2](https://arxiv.org/abs/2610.05362v2). [doi:10.48550/arXiv.2610.05362](https://doi.org/10.48550/arXiv.2610.05362).

**Kit26** J. Kitchen, “Causal Query Compression for Lindblad Dynamics: Optimal Queries and Nearly Linear Local Simulation,” (2026). [arXiv:2609.31312v2](https://arxiv.org/abs/2609.31312v2). [doi:10.48550/arXiv.2609.31312](https://doi.org/10.48550/arXiv.2609.31312).
