---
id: "01MA4T93FNRV22JMVK5SVKVWWE"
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
title: "Schmidt rank three for perfect play with a uniform gap against maximally entangled states"
aliases: ["op-d1443ac282c12087","op_d1443ac282c12087","01MA4T93FNRV22JMVK5SVKVWWE"]
authoredCatalog: {"status":"Unsolved","sourcePath":"database/problems_json/op_d1443ac282c12087.json","record":{"schema":"qiqcop-zoo/record/3","id":"op_d1443ac282c12087","ulid":"01MA4T93FNRV22JMVK5SVKVWWE","aliases":["op_d1443ac282c12087","01MA4T93FNRV22JMVK5SVKVWWE","op-d1443ac282c12087"],"metadata":{"type":"Problem","schemaVersion":"1.0","revision":1,"createdBy":"01M1Q787QRVXGPCXG6KEQTF7N1","createdAt":"2026-12-18T14:53:12.565Z","role":"primary","parentProblemId":null,"parentClauseId":null,"origin":"source-stated","posed":null,"areaIds":["quantum-foundations"],"topicIds":["bell-nonlocality"],"keywords":[],"difficulty":"unrated","verificationCost":"unrated","relatedProblemIds":[]},"title":"Schmidt rank three for perfect play with a uniform gap against maximally entangled states","status":"Unsolved","fields":["Quantum Foundations"],"topics":["Bell nonlocality"],"statement":"Does there exist a finite two-player nonlocal game $G$ that admits a perfect strategy\nusing a pure state of Schmidt rank exactly three and satisfies\n$\\omega_{\\mathrm{ME}}(G)<1$?\n\nA referee samples a pair of questions from a fixed distribution on finite sets, sends one\nquestion to each player, and accepts or rejects their answers using a fixed predicate.\nEach player performs a local positive operator-valued measurement chosen according to the\nquestion received and returns an answer from a finite set. The players may share a state\nbefore the game and cannot communicate during play. A perfect strategy wins with\nprobability one. The Schmidt rank of a pure state is the number of nonzero coefficients in\nits Schmidt decomposition.\n\nDefine $\\omega_{\\mathrm{ME}}(G)$ as the supremum of the winning probability over all\nintegers $d\\geq 1$ and all such local measurements on the shared state\n$d^{-1/2}\\sum_{i=1}^d\\ket{i}\\otimes\\ket{i}$, where the kets denote standard basis vectors.\nA positive answer requires a single game with a gap $\\delta>0$ from one that holds for all\n$d$. A negative answer would show that every game admitting such a rank-three perfect\nstrategy has $\\omega_{\\mathrm{ME}}(G)=1$.","source":"Mančinska \\sourcecite{ref:c12087-source1}{Man26}, Section 1.2, Open question 3, asks for\nthe least possible Schmidt rank and explicitly identifies the rank-three case in the next\nparagraph.","progress":["Mančinska reports a rank-four example from a flagged version of the CK-31 Kochen–Specker\ngame in the discussion following Open question 3 \\sourcecite{ref:c12087-source1}{Man26}."],"references":[{"key":"Man26","label":"ref:c12087-source1","tex":"L. Mančinska,\n  “The right entanglement for perfect nonlocality and zero-error communication,” (2026).\n  \\href{https://arxiv.org/abs/2610.06512v1}{arXiv:2610.06512v1}.\n  \\href{https://doi.org/10.48550/arXiv.2610.06512}{doi:10.48550/arXiv.2610.06512}."}],"comment":"Excluding perfect play separately in every finite dimension would still allow the supremum\nto be one.","contributors":[{"name":"Yuxuan Zhang","anonymous":false}]}}
---
## Source

Mančinska [Man26](https://doi.org/10.48550/arXiv.2610.06512), Section 1.2, Open question 3, asks for the least possible Schmidt rank and explicitly identifies the rank-three case in the next paragraph.

## Progress

Mančinska reports a rank-four example from a flagged version of the CK-31 Kochen–Specker game in the discussion following Open question 3 [Man26](https://doi.org/10.48550/arXiv.2610.06512).

## Comment

Excluding perfect play separately in every finite dimension would still allow the supremum to be one.

## References

**Man26** L. Mančinska, “The right entanglement for perfect nonlocality and zero-error communication,” (2026). [arXiv:2610.06512v1](https://arxiv.org/abs/2610.06512v1). [doi:10.48550/arXiv.2610.06512](https://doi.org/10.48550/arXiv.2610.06512).
