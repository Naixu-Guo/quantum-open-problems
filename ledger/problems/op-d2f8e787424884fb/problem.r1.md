---
id: "01MA4T93HDZ9SKK80C7AV5QMB2"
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
topicIds: ["entanglement-measures"]
keywords: []
difficulty: "unrated"
verificationCost: "unrated"
relatedProblemIds: []
title: "Preservation of maximal entanglement by a global unitary in composite dimensions"
aliases: ["op-d2f8e787424884fb","op_d2f8e787424884fb","01MA4T93HDZ9SKK80C7AV5QMB2"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_d2f8e787424884fb.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_d2f8e787424884fb","ulid":"01MA4T93HDZ9SKK80C7AV5QMB2","aliases":["op_d2f8e787424884fb","01MA4T93HDZ9SKK80C7AV5QMB2","op-d2f8e787424884fb"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.621Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-information-theory"],"topicIds":["entanglement-measures"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Preservation of maximal entanglement by a global unitary in composite dimensions","status":"Unsolved","fields":["Quantum Information Theory"],"topics":["Entanglement measures"],"statement":"For every integer $d\\geq2$ that is not a prime power and every unitary $U$ on\n$\\mathbb{C}^d\\otimes\\mathbb{C}^d$, is there a maximally entangled unit vector $\\ket{\\psi}$\nsuch that $U\\ket{\\psi}$ is also maximally entangled? A vector is maximally entangled when\nthe partial trace of its rank-one projector over either factor is $I_d/d$, with $I_d$ the\nidentity. The input may depend on $U$.","source":"The discussion of the remaining dimensions after Theorem 1.1 in\n\\sourcecite{ref:4884fb-source1}{SBZ26} poses this extension of the non-displaceability\nproblem.","progress":["Theorem 1.1 of \\sourcecite{ref:4884fb-source1}{SBZ26} proves the intersection property for\nprime-power local dimensions."],"references":[{"key":"SBZ26","label":"ref:4884fb-source1","tex":"A. Sawicki, A. Borówka, and K. Życzkowski,\n  “Maximally entangled states are non-displaceable in prime-power local dimensions,” (2026).\n  \\href{https://arxiv.org/abs/2612.09574v1}{arXiv:2612.09574v1}.\n  \\href{https://doi.org/10.48550/arXiv.2612.09574}{doi:10.48550/arXiv.2612.09574}."}],"comment":"The first dimension outside that theorem is six. A counterexample must exclude all\nmaximally entangled inputs for one fixed unitary.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

The discussion of the remaining dimensions after Theorem 1.1 in [SBZ26](https://doi.org/10.48550/arXiv.2612.09574) poses this extension of the non-displaceability problem.

## Progress

Theorem 1.1 of [SBZ26](https://doi.org/10.48550/arXiv.2612.09574) proves the intersection property for prime-power local dimensions.

## Comment

The first dimension outside that theorem is six. A counterexample must exclude all maximally entangled inputs for one fixed unitary.

## References

**SBZ26** A. Sawicki, A. Borówka, and K. Życzkowski, “Maximally entangled states are non-displaceable in prime-power local dimensions,” (2026). [arXiv:2612.09574v1](https://arxiv.org/abs/2612.09574v1). [doi:10.48550/arXiv.2612.09574](https://doi.org/10.48550/arXiv.2612.09574).
