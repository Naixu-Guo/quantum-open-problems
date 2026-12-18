---
id: "01MA4T963Y2Q0H1DJN0Y57R0ZV"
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
areaIds: ["quantum-foundations"]
topicIds: ["bell-nonlocality"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Uniform setting bounds for nonsignaling genuine multipartite nonlocality"
aliases: ["op-b2de83ef3ae81c97","op_b2de83ef3ae81c97","01MA4T963Y2Q0H1DJN0Y57R0ZV"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_b2de83ef3ae81c97.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_b2de83ef3ae81c97","ulid":"01MA4T963Y2Q0H1DJN0Y57R0ZV","aliases":["op_b2de83ef3ae81c97","01MA4T963Y2Q0H1DJN0Y57R0ZV","op-b2de83ef3ae81c97"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.262Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-foundations"],"topicIds":["bell-nonlocality"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Uniform setting bounds for nonsignaling genuine multipartite nonlocality","status":"Unsolved","fields":["Quantum Foundations"],"topics":["Bell nonlocality"],"statement":"For fixed $n\\geq2$ and local dimensions $d_1,\\ldots,d_n\\geq2$, is there a finite bound\n$B(n,d_1,\\ldots,d_n)$ on the number of measurement settings per party sufficient to reveal\ngenuine multipartite nonlocality of every pure state entangled across all bipartitions?\nEach party measures its share of one copy using a chosen finite-outcome positive\noperator-valued measurement. The settings may depend on the state. The Born distribution\nmust lie outside the convex hull of products\n$q_S(\\mathbf{a}_S|\\mathbf{x}_S)q_{S^c}(\\mathbf{a}_{S^c}|\\mathbf{x}_{S^c})$ over all\nnonempty proper subsets $S$ of the parties. Here $\\mathbf{x}$ denotes settings and\n$\\mathbf{a}$ outcomes. Each group response must be nonsignaling, meaning that the output\nmarginal for any subset depends only on the settings of that subset.","source":"This is the setting-count question in the conclusion of\n\\sourcecite{ref:e81c97-source1}{LSZ26} following Theorem 1.","progress":["Theorem 1 of \\sourcecite{ref:e81c97-source1}{LSZ26} gives a finite experiment for each\nstate. Its discussion records two-setting results for bipartite systems and for three\nqubits."],"references":[{"key":"LSZ26","label":"ref:e81c97-source1","tex":"X. Li, O. Scholin, and Y. Zhang,\n  “Equivalence of genuine multipartite entanglement and nonlocality for pure states,” (2026).\n  \\href{https://arxiv.org/abs/2612.27125v1}{arXiv:2612.27125v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.27125}{doi:10.48550/arXiv.2612.27125}."}],"comment":"The bound should be independent of the Schmidt spectra of the state. No uniform lower\nbound on the amount of violation is required.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the setting-count question in the conclusion of [LSZ26](https://doi.org/10.48550/arXiv.2612.27125) following Theorem 1.

## Progress

Theorem 1 of [LSZ26](https://doi.org/10.48550/arXiv.2612.27125) gives a finite experiment for each state. Its discussion records two-setting results for bipartite systems and for three qubits.

## Comment

The bound should be independent of the Schmidt spectra of the state. No uniform lower bound on the amount of violation is required.

## References

**LSZ26** X. Li, O. Scholin, and Y. Zhang, “Equivalence of genuine multipartite entanglement and nonlocality for pure states,” (2026). [arXiv:2612.27125v1](https://arxiv.org/abs/2612.27125v1). [doi:10.48550/arXiv.2612.27125](https://doi.org/10.48550/arXiv.2612.27125).
