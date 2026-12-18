---
id: "01MA4T96R7QXKWMYBR2CNFPVZG"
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
topicIds: ["computational-complexity-and-computability"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Classical versus quantum replies in two-message public-coin proofs"
aliases: ["op-181ca2fb5fefcbd5","op_181ca2fb5fefcbd5","01MA4T96R7QXKWMYBR2CNFPVZG"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_181ca2fb5fefcbd5.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_181ca2fb5fefcbd5","ulid":"01MA4T96R7QXKWMYBR2CNFPVZG","aliases":["op_181ca2fb5fefcbd5","01MA4T96R7QXKWMYBR2CNFPVZG","op-181ca2fb5fefcbd5"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:15.911Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-complexity"],"topicIds":["computational-complexity-and-computability"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Classical versus quantum replies in two-message public-coin proofs","status":"Unsolved","fields":["Quantum Complexity"],"topics":["Computational complexity and computability"],"statement":"Are the promise classes $\\mathsf{QAM}$ and $\\mathsf{QCAM}$ equal? In both classes a\npolynomial-time uniform quantum verifier first sends a uniformly random classical string\nof polynomial length to an unrestricted prover, who replies with a polynomial-length\nmessage depending on the input and the string. In $\\mathsf{QAM}$ the reply can be an\narbitrary quantum state. In $\\mathsf{QCAM}$ it is a classical bit string. There is no\ninitial shared entanglement. On yes instances some prover must achieve acceptance\nprobability at least $2/3$, averaged over the challenge and the verification. On no\ninstances all provers have acceptance probability at most $1/3$.","source":"This is question (b) of Section 1.4 in \\sourcecite{ref:efcbd5-source1}{Liu26}, following\nCorollary 1.2.","progress":["Section 1.4 of \\sourcecite{ref:efcbd5-source1}{Liu26} discusses the characterizations\n$\\mathsf{QAM}=\\mathsf{BP}\\cdot\\mathsf{QMA}$ and\n$\\mathsf{QCAM}=\\mathsf{BP}\\cdot\\mathsf{QCMA}$."],"references":[{"key":"Liu26","label":"ref:efcbd5-source1","tex":"Y. Liu,\n  “Two messages suffice for quantum interactive proof systems,” (2026).\n  \\href{https://arxiv.org/abs/2611.31236v2}{arXiv:2611.31236v2}.\n  \\href{https://doi.org/10.48550/arXiv.2611.31236}{doi:10.48550/arXiv.2611.31236}."}],"comment":"A simulation must preserve the classical public challenge and the two-message structure.\nThe \\href{https://qiqc-op.com/problem/op_bee5499963f5e390/}{general minimum-message\nproblem} permits a different first message.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

This is question (b) of Section 1.4 in [Liu26](https://doi.org/10.48550/arXiv.2611.31236), following Corollary 1.2.

## Progress

Section 1.4 of [Liu26](https://doi.org/10.48550/arXiv.2611.31236) discusses the characterizations $\mathsf{QAM}=\mathsf{BP}\cdot\mathsf{QMA}$ and $\mathsf{QCAM}=\mathsf{BP}\cdot\mathsf{QCMA}$.

## Comment

A simulation must preserve the classical public challenge and the two-message structure. The [general minimum-message problem](https://qiqc-op.com/problem/op_bee5499963f5e390/) permits a different first message.

## References

**Liu26** Y. Liu, “Two messages suffice for quantum interactive proof systems,” (2026). [arXiv:2611.31236v2](https://arxiv.org/abs/2611.31236v2). [doi:10.48550/arXiv.2611.31236](https://doi.org/10.48550/arXiv.2611.31236).
