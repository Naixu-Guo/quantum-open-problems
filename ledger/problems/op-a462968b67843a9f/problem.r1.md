---
id: "01MA4T955ZG6CPE92KY9T2A7G9"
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
topicIds: ["channel-simulation","superchannels-and-quantum-combs"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Critical-rate fidelity for parallel replication of conjugate qubit gates"
aliases: ["op-a462968b67843a9f","op_a462968b67843a9f","01MA4T955ZG6CPE92KY9T2A7G9"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_a462968b67843a9f.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_a462968b67843a9f","ulid":"01MA4T955ZG6CPE92KY9T2A7G9","aliases":["op_a462968b67843a9f","01MA4T955ZG6CPE92KY9T2A7G9","op-a462968b67843a9f"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:14.303Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["channel-simulation","superchannels-and-quantum-combs"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Critical-rate fidelity for parallel replication of conjugate qubit gates","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Channel simulation","Superchannels and quantum combs"],"statement":"What is the limiting optimal Haar-average global channel fidelity for simulating\n$\\ell=\\lfloor ck^2\\rfloor$ copies of the complex conjugate of a qubit unitary from $k$\nparallel uses, for each fixed $c>0$, if this limit exists? Draw $U$ from normalized Haar\nmeasure on $\\mathrm{SU}(2)$ and let $\\bar U$ denote entrywise conjugation in the\ncomputational basis. A deterministic encoder maps $\\ell$ input qubits to $k$ qubits and an\narbitrary finite memory. Apply $U^{\\otimes k}$ with the memory bypassed, then a\ndeterministic decoder to $\\ell$ output qubits. The encoder and decoder are completely\npositive trace-preserving maps independent of $U$.\n\nFor a channel $\\mathcal{N}$ of input dimension $D:=2^\\ell$, use\n$J(\\mathcal{N}):=(\\operatorname{id}\\otimes\\mathcal{N})(\\ket{\\Phi}\\bra{\\Phi})$ with\n$\\ket{\\Phi}:=D^{-1/2}\\sum_{i=1}^D\\ket{i}\\otimes\\ket{i}$. Maximize the Haar average of\n$\\operatorname{Tr}[J(\\mathcal{N}_U)J(\\mathcal{V}_U)]$, where $\\mathcal{N}_U$ is the\nimplemented channel and $\\mathcal{V}_U$ is conjugation by $\\bar U^{\\otimes\\ell}$. Take the\nlimit of these suprema as $k\\to\\infty$.","source":"See the fidelity convention in equation (5) and the critical scaling question in Section\nVIII.A of \\sourcecite{ref:843a9f-source1}{AQS26}.","progress":["Proposition 15 of \\sourcecite{ref:843a9f-source1}{AQS26} evaluates the limit for a\nparticular protocol. Equation (117) gives a general upper bound."],"references":[{"key":"AQS26","label":"ref:843a9f-source1","tex":"R. Adhikari, M. T. Quintino, and M. Studziński,\n  “Optimal quantum circuits for multi-copy unitary complex conjugation,” (2026).\n  \\href{https://arxiv.org/abs/2612.18264v2}{arXiv:2612.18264v2}.\n  \\href{https://doi.org/10.48550/arXiv.2612.18264}{doi:10.48550/arXiv.2612.18264}."}],"comment":"The bounds leave a gap at quadratic output size. A proof of nonconvergence would also\nresolve the question. The figure of merit tests the entire output jointly.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

See the fidelity convention in equation (5) and the critical scaling question in Section VIII.A of [AQS26](https://doi.org/10.48550/arXiv.2612.18264).

## Progress

Proposition 15 of [AQS26](https://doi.org/10.48550/arXiv.2612.18264) evaluates the limit for a particular protocol. Equation (117) gives a general upper bound.

## Comment

The bounds leave a gap at quadratic output size. A proof of nonconvergence would also resolve the question. The figure of merit tests the entire output jointly.

## References

**AQS26** R. Adhikari, M. T. Quintino, and M. Studziński, “Optimal quantum circuits for multi-copy unitary complex conjugation,” (2026). [arXiv:2612.18264v2](https://arxiv.org/abs/2612.18264v2). [doi:10.48550/arXiv.2612.18264](https://doi.org/10.48550/arXiv.2612.18264).
