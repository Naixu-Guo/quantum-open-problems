---
id: "01MA4T96MT8PRBMYV39S1RAC3Y"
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
areaIds: ["quantum-complexity"]
topicIds: ["quantum-circuit-complexity"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Width exponent for exact constant-depth compression with fanout"
aliases: ["op-0e699748a4af875a","op_0e699748a4af875a","01MA4T96MT8PRBMYV39S1RAC3Y"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_0e699748a4af875a.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_0e699748a4af875a","ulid":"01MA4T96MT8PRBMYV39S1RAC3Y","aliases":["op_0e699748a4af875a","01MA4T96MT8PRBMYV39S1RAC3Y","op-0e699748a4af875a"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.802Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["quantum-circuit-complexity"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Width exponent for exact constant-depth compression with fanout","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Quantum circuit complexity"],"statement":"Is there a constant $\\alpha<2$ such that every bounded-arity Clifford and $T$ circuit of\ndepth $D$ on $n$ qubits has an exact, clean, constant-depth implementation of total width\n$\\operatorname{poly}(n)2^{O(D^\\alpha)}$ with unbounded fanout? Use the Hadamard, phase\n$\\operatorname{diag}(1,i)$, $T:=\\operatorname{diag}(1,e^{i\\pi/4})$ and controlled-NOT\ngates. The compressed circuit may also use a gate taking $\\ket{b,\\mathbf{x}}$ to\n$\\ket{b,\\mathbf{x}\\oplus b\\mathbf{1}}$ for one bit $b$ and an arbitrary target bit string\n$\\mathbf{x}$. Each layer has disjoint gates. All ancillary qubits must start and finish in\n$\\ket{0}$, the implementation is unitary throughout, and its action must agree with the\ninput circuit on every input. The depth bound and width constants are independent of\n$n,D$.","source":"This is the first width question in Section 7 of \\sourcecite{ref:af875a-source1}{FS26} for\nthe ordinary-depth branch of Theorem 1.1.","progress":["Theorem 1.1 of \\sourcecite{ref:af875a-source1}{FS26} achieves a uniform constant depth\nwith width $\\operatorname{poly}(n)2^{O(D^2)}$."],"references":[{"key":"FS26","label":"ref:af875a-source1","tex":"M. Folkertsma and F. Speelman,\n  “Shallow quantum circuits are deeper than you think,” (2026).\n  \\href{https://arxiv.org/abs/2612.02413v1}{arXiv:2612.02413v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.02413}{doi:10.48550/arXiv.2612.02413}."}],"comment":"Any fixed subquadratic power in the exponent would settle the proposed improvement. The\nparticularly strong exponent one would allow polynomial width for logarithmic depth.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is the first width question in Section 7 of [FS26](https://doi.org/10.48550/arXiv.2612.02413) for the ordinary-depth branch of Theorem 1.1.

## Progress

Theorem 1.1 of [FS26](https://doi.org/10.48550/arXiv.2612.02413) achieves a uniform constant depth with width $\operatorname{poly}(n)2^{O(D^2)}$.

## Comment

Any fixed subquadratic power in the exponent would settle the proposed improvement. The particularly strong exponent one would allow polynomial width for logarithmic depth.

## References

**FS26** M. Folkertsma and F. Speelman, “Shallow quantum circuits are deeper than you think,” (2026). [arXiv:2612.02413v1](https://arxiv.org/abs/2612.02413v1). [doi:10.48550/arXiv.2612.02413](https://doi.org/10.48550/arXiv.2612.02413).
